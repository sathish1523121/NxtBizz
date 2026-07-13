import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import User from '../models/User.js';
import { Agent, AgentExecution, CRMActivity, Customer, Email, Invoice, Meeting, Memory, Notification, Report, Ticket, Workflow } from '../models/index.js';
import { authorize, requireAuth } from '../middleware/auth.js';
import { analyzeEmail } from '../services/emailService.js';
import { analyzeEmailWithAI } from '../services/aiService.js';
import { calculateBusinessHealth } from '../services/healthService.js';
import { dispatchOrchestration } from '../services/orchestrationService.js';
import { createPdf } from '../services/pdfService.js';
import { notify } from '../services/notificationService.js';

const router = Router(); router.use(requireAuth);
const catchRoute = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const crud = (path, Model, { createRoles = ['Admin', 'Manager', 'Employee'], deleteRoles = ['Admin', 'Manager'] } = {}) => {
  router.get(path, catchRoute(async (_req, res) => res.json(await Model.find().sort({ createdAt: -1 }))));
  router.get(`${path}/:id`, catchRoute(async (req, res) => { const item = await Model.findById(req.params.id); if (!item) return res.status(404).json({ message: 'Record not found' }); return res.json(item); }));
  router.post(path, authorize(...createRoles), catchRoute(async (req, res) => {
    const record = {
      ...req.body,
      // Tenant and audit fields must always be derived from the authenticated session.
      companyId: req.user.companyId,
      createdBy: req.user.id,
      updatedBy: req.user.id
    };

    // A meeting is always organized by the user creating it; clients must not set this.
    if (Model.modelName === 'Meeting') record.organizer = req.user.id;

    return res.status(201).json(await Model.create(record));
  }));
  router.put(`${path}/:id`, authorize(...createRoles), catchRoute(async (req, res) => { const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!item) return res.status(404).json({ message: 'Record not found' }); return res.json(item); }));
  router.delete(`${path}/:id`, authorize(...deleteRoles), catchRoute(async (req, res) => { const item = await Model.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ message: 'Record not found' }); return res.status(204).send(); }));
};

router.get('/dashboard', catchRoute(async (_req, res) => {
  const [customers, invoices, tickets, meetings, emails] = await Promise.all([Customer.find(), Invoice.find(), Ticket.find(), Meeting.find(), Email.find()]);
  const paid = invoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);
  const health = calculateBusinessHealth({ customerSatisfaction: customers.length ? Math.round(customers.reduce((sum, c) => sum + c.healthScore, 0) / customers.length) : 0, responseTime: 75, invoiceCollection: invoices.length ? Math.round((invoices.filter((i) => i.status === 'paid').length / invoices.length) * 100) : 0, ticketResolution: tickets.length ? Math.round((tickets.filter((t) => t.status === 'resolved').length / tickets.length) * 100) : 0, leadConversion: 60, meetingMomentum: meetings.length });
  res.json({ metrics: { customers: customers.length, revenue: paid, openTickets: tickets.filter((t) => t.status !== 'resolved').length, emailsProcessed: emails.filter((e) => e.processed).length }, health, activity: await CRMActivity.find().sort({ createdAt: -1 }).limit(10) });
}));

router.get('/users', authorize('Admin', 'Manager'), catchRoute(async (_req, res) => res.json(await User.find().sort({ createdAt: -1 }))));
router.post('/users', authorize('Admin'), catchRoute(async (req, res) => { const input = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8), role: z.enum(['Admin', 'Manager', 'Employee', 'Viewer']).default('Employee') }).parse(req.body); const user = await User.create({ ...input, passwordHash: await bcrypt.hash(input.password, 12) }); res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role }); }));
router.put('/users/:id', authorize('Admin', 'Manager'), catchRoute(async (req, res) => { const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!user) return res.status(404).json({ message: 'User not found' }); return res.json(user); }));
router.delete('/users/:id', authorize('Admin'), catchRoute(async (req, res) => { await User.findByIdAndDelete(req.params.id); res.status(204).send(); }));

crud('/customers', Customer); crud('/meetings', Meeting); crud('/tickets', Ticket); crud('/invoices', Invoice); crud('/workflows', Workflow); crud('/reports', Report, { deleteRoles: ['Admin'] });

router.post('/emails/process', catchRoute(async (req, res) => {
  const input = z.object({ subject: z.string().min(1).max(500), body: z.string().min(1).max(20_000), sender: z.string().email(), customerId: z.string().optional() }).parse(req.body);
  let analysis = analyzeEmail(input.subject, input.body); let analysisSource = 'rules_fallback';
  try { const ai = await analyzeEmailWithAI(input); analysis = { ...ai, aiSummary: ai.summary }; analysisSource = 'openai'; } catch (error) { console.warn(`AI email analysis unavailable; using rules fallback: ${error.message}`); }
  const email = await Email.create({ ...input, ...analysis, receiver: process.env.EMAIL_FROM || req.user.email, companyId: req.user.companyId, createdBy: req.user.id, updatedBy: req.user.id });
  const dispatch = await dispatchOrchestration({ email, userId: req.user.id, companyId: req.user.companyId, io: req.app.locals.io });
  res.status(201).json({ email, dispatch, analysisSource });
}));
router.get('/emails', catchRoute(async (_req, res) => res.json(await Email.find().sort({ createdAt: -1 }))));
router.get('/emails/:id', catchRoute(async (req, res) => { const email = await Email.findById(req.params.id); if (!email) return res.status(404).json({ message: 'Email not found' }); return res.json(email); }));

router.get('/crm', catchRoute(async (_req, res) => res.json(await CRMActivity.find().sort({ createdAt: -1 }))));
router.post('/crm/note', catchRoute(async (req, res) => res.status(201).json(await CRMActivity.create({ ...req.body, type: 'note', createdBy: req.user.id }))));
router.post('/crm/activity', catchRoute(async (req, res) => res.status(201).json(await CRMActivity.create({ ...req.body, createdBy: req.user.id }))));

router.get('/invoices/:id/download', catchRoute(async (req, res) => { const invoice = await Invoice.findById(req.params.id).populate('customerId'); if (!invoice) return res.status(404).json({ message: 'Invoice not found' }); if (!invoice.pdfUrl) { invoice.pdfUrl = await createPdf({ filename: `invoice-${invoice.id}`, title: `Invoice ${invoice.id}`, lines: [`Customer: ${invoice.customerId?.name || 'Unassigned'}`, `Due date: ${invoice.dueDate?.toDateString() || 'Not set'}`, `Amount due: ${invoice.amount}`, 'Generated by NxtBiz'] }); await invoice.save(); } return res.json({ pdfUrl: invoice.pdfUrl }); }));

router.post('/reports/generate', catchRoute(async (req, res) => { const input = z.object({ type: z.string().default('weekly'), title: z.string().min(1), summary: z.string().default('NxtBiz operational report'), metrics: z.record(z.any()).default({}), recommendations: z.array(z.string()).default([]) }).parse(req.body); const report = await Report.create({ ...input, generatedBy: req.user.id }); report.pdfUrl = await createPdf({ filename: `report-${report.id}`, title: report.title, lines: [report.summary, ...Object.entries(input.metrics).map(([key, value]) => `${key}: ${value}`), 'Recommendations:', ...input.recommendations] }); await report.save(); res.status(201).json(report); }));

router.get('/agents', catchRoute(async (_req, res) => res.json(await Agent.find().sort({ agentId: 1 }))));
router.get('/agents/executions', catchRoute(async (_req, res) => res.json(await AgentExecution.find().sort({ createdAt: -1 }))));
router.post('/agents/run', authorize('Admin', 'Manager'), catchRoute(async (req, res) => { const email = await Email.findOne({ _id: req.body.emailId, companyId: req.user.companyId }); if (!email) return res.status(404).json({ message: 'Email not found' }); res.status(202).json({ dispatch: await dispatchOrchestration({ email, userId: req.user.id, companyId: req.user.companyId, io: req.app.locals.io }) }); }));

router.post('/workflows/:id/execute', catchRoute(async (req, res) => { const workflow = await Workflow.findById(req.params.id); if (!workflow) return res.status(404).json({ message: 'Workflow not found' }); const payload = req.body || {}; const matches = !workflow.condition || JSON.stringify(payload).includes(workflow.condition); if (matches && /ticket/i.test(workflow.action || '') && payload.customerId) await Ticket.create({ customerId: payload.customerId, issue: `Workflow: ${workflow.name}`, priority: 'high' }); if (matches && /notify/i.test(workflow.action || '')) await notify(req.app.locals.io, { userId: req.user.id, type: 'workflow_executed', title: 'Workflow executed', message: workflow.name, metadata: { workflowId: workflow.id } }); workflow.logs.push({ status: matches ? 'completed' : 'skipped', payload, at: new Date() }); await workflow.save(); req.app.locals.io?.emit('workflow_executed', { workflowId: workflow.id, status: matches ? 'completed' : 'skipped' }); res.json(workflow); }));

router.get('/memory/search', catchRoute(async (req, res) => { const q = req.query.q || ''; res.json(await Memory.find({ $or: [{ key: { $regex: q, $options: 'i' } }, { value: { $regex: q, $options: 'i' } }, { tags: { $regex: q, $options: 'i' } }] }).limit(50)); }));
router.get('/notifications', catchRoute(async (req, res) => res.json(await Notification.find({ $or: [{ userId: req.user.id }, { userId: null }] }).sort({ createdAt: -1 }))));
router.put('/notifications/:id', catchRoute(async (req, res) => res.json(await Notification.findByIdAndUpdate(req.params.id, req.body, { new: true }))));

export default router;

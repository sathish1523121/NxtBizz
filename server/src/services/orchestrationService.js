import { Agent, AgentExecution, CRMActivity, Email, Memory } from '../models/index.js';
import { notify } from './notificationService.js';
import { enqueueOrRun } from './queueService.js';

const plannedAgents = { schedule_meeting: 'meeting-agent', invoice_request: 'invoice-agent', support_request: 'customer-support-agent', sales_opportunity: 'email-agent' };

async function execute(agentId, eventId, input, output, { companyId, userId }) {
  const execution = await AgentExecution.create({ agentId, eventId, status: 'running', input, logs: ['Execution started'], startedAt: new Date(), companyId, createdBy: userId, updatedBy: userId });
  execution.status = 'completed'; execution.output = output; execution.logs.push('Execution completed'); execution.finishedAt = new Date(); await execution.save();
  await Agent.findOneAndUpdate({ agentId, companyId }, { status: 'idle', lastExecution: new Date(), $push: { logs: { status: 'completed', at: new Date() } } });
  return execution;
}

export async function orchestrate({ email, userId, companyId, io }) {
  const eventId = `email:${email.id}`;
  const plan = ['intent-agent', 'task-planner-agent', plannedAgents[email.intent], 'crm-agent', 'chief-of-staff-agent'].filter(Boolean);
  const executions = [];
  for (const agentId of plan) executions.push(await execute(agentId, eventId, { emailId: email.id, intent: email.intent, aiSummary: email.aiSummary }, { action: `Completed ${agentId}` }, { companyId, userId }));
  if (email.customerId) {
    await CRMActivity.create({ customerId: email.customerId, activityType: 'email', title: `Email processed: ${email.subject}`, description: `Intent: ${email.intent}; urgency: ${email.urgency}`, companyId, createdBy: userId, updatedBy: userId });
    await Memory.create({ scope: 'customer', customerId: email.customerId, agentId: 'chief-of-staff-agent', key: `email-${email.id}`, value: email.aiSummary || email.subject, tags: [email.intent, email.urgency], source: 'email', companyId, createdBy: userId, updatedBy: userId });
  }
  email.processed = true; await email.save();
  io?.emit('agent_completed', { eventId, emailId: email.id, executions });
  await notify(io, { userId, companyId, type: 'agent_completed', title: 'Agent orchestration completed', message: `Completed ${plan.length} agents for ${email.subject}`, metadata: { eventId } });
  return executions;
}

export async function dispatchOrchestration({ email, userId, companyId, io }) {
  return enqueueOrRun(
    { emailId: email.id, userId, companyId },
    async () => ({ mode: 'synchronous', executions: await orchestrate({ email, userId, companyId, io }) })
  );
}

export async function processOrchestrationJob({ emailId, userId, companyId }, io) {
  const email = await Email.findOne({ _id: emailId, companyId });
  if (!email) throw new Error('Queued email no longer exists');
  return orchestrate({ email, userId, companyId, io });
}

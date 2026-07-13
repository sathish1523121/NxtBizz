import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {
  Company,
  User,
  Role,
  Department,
  Customer,
  Workflow,
  Project,
  Task,
  Agent,
  SystemSettings
} from '../models/index.js';

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required to seed NxtBiz');
await mongoose.connect(process.env.MONGODB_URI);

console.info('Dropping existing database for a clean multi-tenant seed...');
await mongoose.connection.db.dropDatabase();

console.info('Starting NxtBiz database seed...');

// 1. Seed Company (Tenant)
const company = await Company.findOneAndUpdate(
  { email: 'hello@nxtbiz.local' },
  { 
    name: 'NxtBiz Demo Tenant',
    legalName: 'NxtBiz Operations Corp',
    registrationNumber: 'REG123456',
    gstNumber: 'GST987654321',
    industry: 'Technology',
    website: 'https://nxtbiz.local',
    email: 'hello@nxtbiz.local',
    phone: '+15550199',
    timezone: 'UTC',
    currency: 'USD',
    subscriptionPlan: 'enterprise',
    subscriptionStatus: 'active'
  },
  { upsert: true, new: true }
);
const companyId = company._id;

// 2. Seed Roles and Permissions
const roles = [
  { roleName: 'Admin', permissions: ['Dashboard', 'Customers', 'CRM', 'Invoices', 'Meetings', 'Projects', 'Reports', 'Support', 'Finance', 'AI Agents', 'Workflow Builder', 'Settings', 'User Management', 'Role Management', 'Audit Logs'], description: 'Full access to NxtBiz operations', priority: 1, systemRole: true, customRole: false, companyId },
  { roleName: 'Manager', permissions: ['Dashboard', 'Customers', 'CRM', 'Invoices', 'Meetings', 'Projects', 'Reports', 'Support', 'AI Agents', 'Settings'], description: 'Managerial operations access', priority: 2, systemRole: true, customRole: false, companyId },
  { roleName: 'Employee', permissions: ['Dashboard', 'Customers', 'CRM', 'Meetings', 'Projects', 'Support'], description: 'Standard employee dashboard access', priority: 3, systemRole: true, customRole: false, companyId },
  { roleName: 'Viewer', permissions: ['Dashboard', 'Customers', 'Meetings'], description: 'Read-only viewer access', priority: 4, systemRole: true, customRole: false, companyId }
];
for (const r of roles) {
  await Role.findOneAndUpdate({ roleName: r.roleName, companyId }, r, { upsert: true });
}

// 3. Seed Department
const dept = await Department.findOneAndUpdate(
  { name: 'Operations', companyId },
  { name: 'Operations', description: 'NxtBiz Core operations and automation management', companyId },
  { upsert: true, new: true }
);

// 4. Seed User
const passwordHash = await bcrypt.hash('Admin12345', 12);
const adminUser = await User.findOneAndUpdate(
  { email: 'admin@nxtbiz.local' },
  {
    firstName: 'NxtBiz',
    lastName: 'Admin',
    name: 'NxtBiz Admin',
    email: 'admin@nxtbiz.local',
    passwordHash,
    role: 'Admin',
    department: dept._id,
    active: true,
    emailVerified: true,
    companyId
  },
  { upsert: true, new: true }
);

// Update company owner
company.ownerUserId = adminUser._id;
await company.save();

// 5. Seed Customer
const customer = await Customer.findOneAndUpdate(
  { email: 'hello@northstar.example', companyId },
  {
    name: 'Northstar Labs',
    email: 'hello@northstar.example',
    company: 'Northstar Labs',
    tags: ['demo'],
    healthScore: 82,
    crmOwner: adminUser._id,
    companyId
  },
  { upsert: true, new: true }
);

// 6. Seed Workflow
await Workflow.findOneAndUpdate(
  { name: 'Negative Email Escalation', companyId },
  {
    trigger: 'email_received',
    condition: 'negative',
    action: 'create ticket and notify',
    enabled: true,
    steps: [
      { type: 'trigger', label: 'Incoming email' },
      { type: 'condition', label: 'Sentiment is negative' },
      { type: 'action', label: 'Create ticket and notify' }
    ],
    companyId
  },
  { upsert: true }
);

// 7. Seed Project and Task
const project = await Project.findOneAndUpdate(
  { name: 'Demo Migration Project', companyId },
  {
    name: 'Demo Migration Project',
    customerId: customer._id,
    projectManager: adminUser._id,
    members: [adminUser._id],
    milestones: [{ title: 'Kickoff', completed: true }],
    budget: { allocated: 5000, currency: 'USD' },
    progress: 10,
    riskLevel: 'low',
    companyId
  },
  { upsert: true, new: true }
);

await Task.findOneAndUpdate(
  { name: 'Deploy Initial Stack', projectId: project._id, companyId },
  {
    projectId: project._id,
    name: 'Deploy Initial Stack',
    description: 'Verify deployment environment and connections',
    priority: 'high',
    assignedTo: adminUser._id,
    completionPercentage: 100,
    companyId
  },
  { upsert: true, new: true }
);

// 8. Seed AI Agents
const agentsList = [
  { agentId: 'intent-agent', agentName: 'Intent Detection Agent', agentType: 'intent', capabilities: ['intent-classification'] },
  { agentId: 'task-planner-agent', agentName: 'Task Planner Agent', agentType: 'task-planner', capabilities: ['task-planning'] },
  { agentId: 'email-agent', agentName: 'Email Agent', agentType: 'email', capabilities: ['email-analysis', 'auto-response'] },
  { agentId: 'crm-agent', agentName: 'CRM Agent', agentType: 'crm', capabilities: ['timeline-activity-tracking'] },
  { agentId: 'meeting-agent', agentName: 'Meeting Coordinator Agent', agentType: 'meeting', capabilities: ['meeting-scheduling', 'transcription'] },
  { agentId: 'invoice-agent', agentName: 'Billing & Invoice Agent', agentType: 'invoice', capabilities: ['invoice-generation', 'payment-matching'] },
  { agentId: 'customer-support-agent', agentName: 'Support Agent', agentType: 'support', capabilities: ['ticket-routing', 'resolution-suggestions'] },
  { agentId: 'chief-of-staff-agent', agentName: 'Chief of Staff Agent', agentType: 'chief-of-staff', capabilities: ['summary-generation', 'orchestration-management'] }
];

for (const a of agentsList) {
  await Agent.findOneAndUpdate(
    { agentId: a.agentId, companyId },
    { ...a, status: 'idle', companyId },
    { upsert: true }
  );
}

// 9. Seed System Settings
await SystemSettings.findOneAndUpdate(
  {},
  {
    smtp: { host: 'smtp.nxtbiz.local', port: 587, user: 'smtp_user', pass: 'smtp_pass' },
    redis: { host: 'localhost', port: 6379 },
    branding: { name: 'NxtBiz', themeColor: '#60a5fa' },
    theme: 'dark'
  },
  { upsert: true }
);

console.info(`NxtBiz seed complete for tenant: ${company.name}.`);
console.info('Demo login account: admin@nxtbiz.local / Admin12345');

await mongoose.disconnect();

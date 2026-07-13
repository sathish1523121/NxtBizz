import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const AgentSchema = new Schema({
  agentId: { type: String, required: true },
  agentName: { type: String, required: true },
  agentType: { 
    type: String, 
    enum: ['intent', 'task-planner', 'crm', 'email', 'meeting', 'invoice', 'support', 'finance', 'analytics', 'chief-of-staff', 'workflow'] 
  },
  description: String,
  capabilities: [String],
  config: Schema.Types.Mixed,
  lastExecution: Date, // Keep legacy execution fields
  logs: [Schema.Types.Mixed] // Keep legacy execution fields
}, { timestamps: true });

// Tenant-aware unique index
AgentSchema.index({ agentId: 1, companyId: 1 }, { unique: true });

AgentSchema.plugin(tenantAndAuditPlugin);

export default model('Agent', AgentSchema);

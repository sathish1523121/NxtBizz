import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const WorkflowSchema = new Schema({
  name: { type: String, required: true },
  trigger: { type: String, enum: ['email_received', 'ticket_created', 'invoice_overdue', 'meeting_scheduled'] },
  condition: String,
  action: String,
  steps: [{ type: { type: String, enum: ['trigger', 'condition', 'action'] }, label: String }], // Keep legacy steps field
  enabled: { type: Boolean, default: true }, // Keep legacy enabled field
  approvalRequired: { type: Boolean, default: false },
  retryPolicy: {
    attempts: { type: Number, default: 3 },
    backoffMinutes: { type: Number, default: 15 }
  },
  logs: [Schema.Types.Mixed] // Keep legacy logs field
}, { timestamps: true });

WorkflowSchema.plugin(tenantAndAuditPlugin);

export default model('Workflow', WorkflowSchema);

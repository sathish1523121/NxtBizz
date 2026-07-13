import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const CRMActivitySchema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  activityType: { type: String, enum: ['meeting', 'call', 'email', 'invoice', 'ticket', 'workflow', 'note', 'recommendation'], required: true },
  title: { type: String, required: true },
  description: String,
  attachments: [String],
  referenceId: { type: Schema.Types.ObjectId }
}, { timestamps: true });

CRMActivitySchema.plugin(tenantAndAuditPlugin);

export default model('CRMActivity', CRMActivitySchema);

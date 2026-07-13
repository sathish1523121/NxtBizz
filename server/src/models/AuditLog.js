import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const AuditLogSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, enum: ['create', 'update', 'delete', 'login', 'logout'], required: true },
  collectionName: { type: String, required: true },
  recordId: { type: Schema.Types.ObjectId, required: true },
  oldValue: Schema.Types.Mixed,
  newValue: Schema.Types.Mixed,
  ipAddress: String,
  browser: String
}, { timestamps: true });

AuditLogSchema.plugin(tenantAndAuditPlugin);

export default model('AuditLog', AuditLogSchema);

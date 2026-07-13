import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const RoleSchema = new Schema({
  roleName: { type: String, required: true, enum: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  permissions: [{ type: String }],
  description: String,
  priority: { type: Number, default: 0 },
  systemRole: { type: Boolean, default: false },
  customRole: { type: Boolean, default: true }
}, { timestamps: true });

RoleSchema.plugin(tenantAndAuditPlugin);

export default model('Role', RoleSchema);

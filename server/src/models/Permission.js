import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const PermissionSchema = new Schema({
  module: { 
    type: String, 
    required: true, 
    enum: [
      'Dashboard', 'Customers', 'CRM', 'Invoices', 'Meetings', 'Projects', 
      'Reports', 'Support', 'Finance', 'AI Agents', 'Workflow Builder', 
      'Settings', 'User Management', 'Role Management', 'Audit Logs'
    ] 
  },
  actions: [{ type: String, enum: ['create', 'read', 'update', 'delete', 'execute'] }]
}, { timestamps: true });

PermissionSchema.plugin(tenantAndAuditPlugin);

export default model('Permission', PermissionSchema);

import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const DepartmentSchema = new Schema({
  name: { 
    type: String, 
    required: true, 
    enum: ['HR', 'Sales', 'Marketing', 'Finance', 'Support', 'IT', 'Operations', 'Management'] 
  },
  departmentHead: { type: Schema.Types.ObjectId, ref: 'User' },
  employees: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  budget: {
    allocated: { type: Number, default: 0 },
    spent: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' }
  },
  description: String
}, { timestamps: true });

DepartmentSchema.plugin(tenantAndAuditPlugin);

export default model('Department', DepartmentSchema);

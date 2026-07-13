import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const ProjectSchema = new Schema({
  name: { type: String, required: true },
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
  projectManager: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  tasks: [{ type: Schema.Types.ObjectId, ref: 'Task' }],
  milestones: [{
    title: { type: String, required: true },
    dueDate: Date,
    completed: { type: Boolean, default: false }
  }],
  budget: {
    allocated: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' }
  },
  progress: { type: Number, min: 0, max: 100, default: 0 },
  riskLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'low' }
}, { timestamps: true });

ProjectSchema.plugin(tenantAndAuditPlugin);

export default model('Project', ProjectSchema);

import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const TaskSchema = new Schema({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  name: { type: String, required: true },
  description: String,
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  dueDate: Date,
  completionPercentage: { type: Number, min: 0, max: 100, default: 0 },
  dependencies: [{ type: Schema.Types.ObjectId, ref: 'Task' }],
  comments: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    comment: String,
    at: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

TaskSchema.plugin(tenantAndAuditPlugin);

export default model('Task', TaskSchema);

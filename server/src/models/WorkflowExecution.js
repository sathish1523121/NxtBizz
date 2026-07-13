import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const WorkflowExecutionSchema = new Schema({
  workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true },
  executionTime: { type: Date, default: Date.now },
  input: Schema.Types.Mixed,
  output: Schema.Types.Mixed,
  duration: Number, // milliseconds
  errors: String
}, { timestamps: true });

WorkflowExecutionSchema.plugin(tenantAndAuditPlugin);

export default model('WorkflowExecution', WorkflowExecutionSchema);

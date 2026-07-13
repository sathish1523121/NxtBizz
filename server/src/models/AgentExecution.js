import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const AgentExecutionSchema = new Schema({
  agentId: { type: String, required: true },
  eventId: String, // Keep legacy field
  workflowId: { type: Schema.Types.ObjectId },
  input: Schema.Types.Mixed,
  output: Schema.Types.Mixed,
  duration: Number,
  memoryUsed: Number,
  error: String, // Keep legacy field
  errors: String,
  logs: [String],
  startedAt: Date, // Keep legacy field
  finishedAt: Date // Keep legacy field
}, { timestamps: true });

AgentExecutionSchema.plugin(tenantAndAuditPlugin);

export default model('AgentExecution', AgentExecutionSchema);

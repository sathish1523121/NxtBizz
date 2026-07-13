import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const AgentMemorySchema = new Schema({
  agentId: { type: String, required: true },
  key: { type: String, required: true },
  value: { type: String, required: true },
  embeddingReference: [Number],
  tags: [String],
  importanceScore: { type: Number, min: 1, max: 10, default: 5 }
}, { timestamps: true });

AgentMemorySchema.plugin(tenantAndAuditPlugin);

export default model('AgentMemory', AgentMemorySchema);

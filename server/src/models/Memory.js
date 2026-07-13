import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const MemorySchema = new Schema({
  scope: { type: String, enum: ['customer', 'agent'] },
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
  agentId: String,
  key: { type: String, required: true },
  value: { type: String, required: true },
  tags: [String],
  importanceScore: { type: Number, default: 5 },
  source: String,
  embeddingReference: [Number]
}, { timestamps: true });

MemorySchema.plugin(tenantAndAuditPlugin);

export default model('Memory', MemorySchema);

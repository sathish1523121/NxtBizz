import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const CustomerMemorySchema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  key: { type: String, required: true },
  value: { type: String, required: true },
  tags: [String],
  importanceScore: { type: Number, min: 1, max: 10, default: 5 },
  source: String
}, { timestamps: true });

CustomerMemorySchema.plugin(tenantAndAuditPlugin);

export default model('CustomerMemory', CustomerMemorySchema);

import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const KnowledgeBaseSchema = new Schema({
  title: { type: String, required: true },
  document: { type: String, required: true },
  category: String,
  fileUrl: String,
  embeddingId: String,
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  version: { type: Number, default: 1 }
}, { timestamps: true });

KnowledgeBaseSchema.plugin(tenantAndAuditPlugin);

export default model('KnowledgeBase', KnowledgeBaseSchema);

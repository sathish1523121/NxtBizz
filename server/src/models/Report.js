import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const ReportSchema = new Schema({
  reportType: { type: String, enum: ['weekly', 'monthly', 'quarterly', 'financial', 'executive'], required: true },
  title: { type: String, required: true }, // Keep legacy title field
  summary: { type: String, required: true },
  metrics: Schema.Types.Mixed,
  charts: Schema.Types.Mixed,
  recommendations: [String],
  pdfUrl: String
}, { timestamps: true });

ReportSchema.plugin(tenantAndAuditPlugin);

export default model('Report', ReportSchema);

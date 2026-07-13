import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const EmailSchema = new Schema({
  subject: { type: String, required: true },
  body: { type: String, required: true },
  sender: { type: String, required: true },
  receiver: { type: String, required: true },
  intent: { type: String, enum: ['general_inquiry', 'schedule_meeting', 'invoice_request', 'support_request', 'sales_opportunity'] },
  sentiment: { type: String, enum: ['positive', 'neutral', 'negative'] },
  urgency: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
  confidence: Number,
  aiSummary: String,
  autoResponse: String,
  recommendations: [String],
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
  workflowId: { type: Schema.Types.ObjectId },
  processed: { type: Boolean, default: false }
}, { timestamps: true });

EmailSchema.plugin(tenantAndAuditPlugin);

export default model('Email', EmailSchema);

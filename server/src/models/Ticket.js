import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const TicketSchema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  issue: { type: String, required: true },
  priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  category: String,
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  resolution: String,
  resolutionTime: Number,
  slaDeadline: Date,
  attachments: [String]
}, { timestamps: true });

TicketSchema.plugin(tenantAndAuditPlugin);

export default model('Ticket', TicketSchema);

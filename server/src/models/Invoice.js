import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const InvoiceSchema = new Schema({
  invoiceNumber: { type: String, required: true },
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  invoiceDate: { type: Date, required: true },
  dueDate: { type: Date, required: true },
  currency: { type: String, default: 'USD' },
  subtotal: { type: Number, required: true },
  tax: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  grandTotal: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['draft', 'unpaid', 'paid', 'overdue', 'cancelled'], default: 'draft' },
  paymentMethod: String,
  lineItems: [{ description: String, quantity: Number, rate: Number, amount: Number }],
  pdfUrl: String
}, { timestamps: true });

InvoiceSchema.plugin(tenantAndAuditPlugin);

export default model('Invoice', InvoiceSchema);

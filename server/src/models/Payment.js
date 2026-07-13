import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const PaymentSchema = new Schema({
  invoiceId: { type: Schema.Types.ObjectId, ref: 'Invoice', required: true },
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['card', 'bank_transfer', 'ach', 'cash'] },
  gateway: { type: String, default: 'stripe' },
  transactionId: { type: String, unique: true },
  paymentStatus: { type: String, enum: ['pending', 'succeeded', 'failed'], default: 'pending' },
  receiptUrl: String
}, { timestamps: true });

PaymentSchema.plugin(tenantAndAuditPlugin);

export default model('Payment', PaymentSchema);

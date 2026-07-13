import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const CustomerSchema = new Schema({
  name: { type: String, required: true },
  company: String,
  email: { type: String, required: true },
  phone: String,
  website: String,
  industry: String,
  address: {
    street: String,
    city: String,
    state: String,
    country: String,
    postalCode: String
  },
  leadSource: String,
  customerType: { type: String, enum: ['lead', 'contact', 'customer'], default: 'lead' },
  tags: [String],
  healthScore: { type: Number, min: 0, max: 100, default: 100 },
  preferences: Schema.Types.Mixed,
  assignedEmployee: { type: Schema.Types.ObjectId, ref: 'User' },
  crmOwner: { type: Schema.Types.ObjectId, ref: 'User' },
  lifetimeValue: { type: Number, default: 0 },
  notes: String
}, { timestamps: true });

CustomerSchema.plugin(tenantAndAuditPlugin);

export default model('Customer', CustomerSchema);

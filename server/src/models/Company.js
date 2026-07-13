import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const CompanySchema = new Schema({
  name: { type: String, required: true },
  legalName: String,
  registrationNumber: { type: String, index: true },
  gstNumber: String,
  industry: String,
  website: String,
  logo: String,
  email: { type: String, required: true, unique: true, index: true },
  phone: String,
  address: {
    street: String,
    city: String,
    state: String,
    country: String,
    postalCode: String
  },
  timezone: { type: String, default: 'UTC' },
  currency: { type: String, default: 'USD' },
  subscriptionPlan: { type: String, enum: ['trial', 'growth', 'enterprise'], default: 'trial' },
  subscriptionStatus: { type: String, enum: ['active', 'past_due', 'cancelled'], default: 'active' },
  trialExpiry: Date,
  ownerUserId: { type: Schema.Types.ObjectId, ref: 'User' },
  employeeCount: { type: Number, default: 0 }
}, { timestamps: true });

CompanySchema.plugin(tenantAndAuditPlugin, { excludeTenancy: true });

export default model('Company', CompanySchema);

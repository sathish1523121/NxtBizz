import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const SystemSettingsSchema = new Schema({
  smtp: {
    host: String,
    port: Number,
    user: String,
    pass: String
  },
  redis: {
    host: String,
    port: Number
  },
  openAiKey: String,
  geminiKey: String,
  ollamaUrl: String,
  branding: {
    name: { type: String, default: 'NxtBiz' },
    themeColor: String,
    logoUrl: String
  },
  theme: { type: String, enum: ['light', 'dark'], default: 'dark' }
}, { timestamps: true });

SystemSettingsSchema.plugin(tenantAndAuditPlugin, { excludeTenancy: true });

export default model('SystemSettings', SystemSettingsSchema);

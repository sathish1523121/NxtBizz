import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const userSchema = new Schema({
  employeeId: String,
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  name: { type: String, trim: true, maxlength: 100 }, // maintain legacy name field
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: String,
  passwordHash: { type: String, required: true, select: false },
  profileImage: String,
  role: { type: String, required: true, enum: ['Admin', 'Manager', 'Employee', 'Viewer'], default: 'Employee' },
  department: { type: Schema.Types.ObjectId, ref: 'Department' },
  designation: String,
  active: { type: Boolean, default: true },
  lastLoginAt: { type: Date, default: null }, // legacy field name
  emailVerified: { type: Boolean, default: false },
  phoneVerified: { type: Boolean, default: false },
  otpStatus: {
    codeHash: String,
    expiresAt: Date
  },
  twoFactorEnabled: { type: Boolean, default: false },
  refreshTokenHash: { type: String, select: false, default: null },
  loginAttempts: { type: Number, default: 0 },
  accountLocked: { type: Boolean, default: false },
  preferences: Schema.Types.Mixed,
  notificationSettings: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    sms: { type: Boolean, default: false }
  }
}, { timestamps: true });

userSchema.plugin(tenantAndAuditPlugin);

export default model('User', userSchema);

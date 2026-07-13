import mongoose from 'mongoose';
import { tenantAndAuditPlugin } from './plugins/tenantAndAuditPlugin.js';

const { Schema, model } = mongoose;

const MeetingSchema = new Schema({
  title: { type: String, required: true },
  organizer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  attendees: [String],
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
  date: Date,
  startTime: Date,
  endTime: Date,
  notes: String,
  outcome: String,
  actionItems: [String],
  recordingUrl: String,
  transcript: String,
  aiSummary: String
}, { timestamps: true });

MeetingSchema.plugin(tenantAndAuditPlugin);

export default model('Meeting', MeetingSchema);

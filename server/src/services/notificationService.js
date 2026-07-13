import { Notification } from '../models/index.js';

export async function notify(io, { userId, companyId, type, title, message, metadata = {} }) {
  const notification = await Notification.create({ userId, companyId, type, title, message, metadata, createdBy: userId, updatedBy: userId });
  io?.emit(type, notification);
  return notification;
}

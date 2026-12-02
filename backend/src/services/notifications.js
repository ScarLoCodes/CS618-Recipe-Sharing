import { Notification } from "../db/models/notification.js";
export async function createMessage({ username, message, room }) {
  const messageDoc = new Notification({ username, message, room });
  return await messageDoc.save();
}
export async function getNotifsByRoom(room) {
  return await Notification.find({ room }).sort({ sent: 1 });
}

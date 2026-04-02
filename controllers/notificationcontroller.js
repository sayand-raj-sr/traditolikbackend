const Notification = require("../models/notificationmodel");

/* Save notification (used by socket) */
exports.saveNotification = async (data) => {
  const notification = new Notification({
    title: data.title,
    message: data.message
  });

  await notification.save();
  return notification;
};

exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
};

exports.deleteNotification = async (req, res) => {
  const { id } = req.params;
  await Notification.findByIdAndDelete(id);
  res.json({ success: true });
};
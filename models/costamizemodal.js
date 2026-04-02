const mongoose = require("mongoose");

const customEventSchema = new mongoose.Schema({
  userMail: { type: String, required: true },
  title: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  peopleCount: { type: Number, required: true },
  type: { type: String, required: true },
  price: { type: Number },
  status: { type: String, default: "PENDING" },
  createdAt: { type: Date, default: Date.now },
  description: { type: String, default: "" },
  price: { type: Number, default: 0 },
  imageUrl: { type: String, default: "" },
  handlerMail:{type: String, default: ""}
});

module.exports = mongoose.model("customevents", customEventSchema);

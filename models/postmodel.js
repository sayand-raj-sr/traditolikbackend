const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    postimg: {
      type: String,
      required: true,
    },
    userMail: {
      type: String,
      required: true,
    },
    likes: {
      type: [String], // userMail
      default: [],
    },
    comments: [
      {
        user: { type: String, required: true },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("posts", postSchema);

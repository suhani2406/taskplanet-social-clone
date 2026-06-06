const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    username: {
      type: String,
      required: true,
    },

    text: {
      type: String,
    },

    image: {
      type: String,
    },

    likes: [
      {
        userId: String,
        username: String,
      },
    ],

    comments: [
      {
        userId: String,
        username: String,
        text: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
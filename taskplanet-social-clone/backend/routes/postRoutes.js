const express = require("express");

const Post = require("../models/Post");
const User = require("../models/User");

const auth = require("../middleware/auth");

const router = express.Router();


// CREATE POST
router.post("/", auth, async (req, res) => {

  try {

    const { text, image } = req.body;

    const user = await User.findById(req.user.id);

    const post = await Post.create({
      user: user._id,
      username: user.username,
      text,
      image,
    });

    res.status(201).json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});


// GET ALL POSTS
router.get("/", async (req, res) => {

  try {

    const posts = await Post.find().sort({
      createdAt: -1,
    });

    res.json(posts);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});
// LIKE / UNLIKE POST
router.put("/:id/like", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const post = await Post.findById(req.params.id);

    const alreadyLiked = post.likes.find(
      (like) => like.userId === req.user.id
    );

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (like) => like.userId !== req.user.id
      );
    } else {
      post.likes.push({
        userId: req.user.id,
        username: user.username,
      });
    }

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// COMMENT ON POST
router.post("/:id/comment", auth, async (req, res) => {
  try {
    const { text } = req.body;

    const user = await User.findById(req.user.id);
    const post = await Post.findById(req.params.id);

    post.comments.push({
      userId: req.user.id,
      username: user.username,
      text,
    });

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
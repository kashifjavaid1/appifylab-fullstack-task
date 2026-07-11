import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const { text, visibility } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Post text is required",
      });
    }

    const post = await Post.create({
      text,
      visibility,
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
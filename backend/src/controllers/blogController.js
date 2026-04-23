import { validationResult } from "express-validator";
import BlogPost from "../models/BlogPost.js";

export const getPosts = async (req, res) => {
  try {
    const { tag, page = 1, limit = 10 } = req.query;
    const filter = { published: true };
    if (tag) filter.tag = new RegExp(tag, "i");

    const [data, total] = await Promise.all([
      BlogPost.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit)).select("-content"),
      BlogPost.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      data,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getPost = async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true });
    if (!post) return res.status(404).json({ success: false, message: "Post nahi mili" });
    return res.json({ success: true, data: post });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ success: false, errors: errors.array() });

  try {
    const post = await BlogPost.create(req.body);
    return res.status(201).json({ success: true, data: post });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ success: false, message: "Is slug ka post pehle se hai" });
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updatePost = async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ success: false, message: "Post nahi mili" });
    return res.json({ success: true, data: post });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: "Post nahi mili" });
    return res.json({ success: true, message: "Post delete ho gayi" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

import mongoose from "mongoose";

const blogPostSchema = new mongoose.Schema(
  {
    title:     { type: String, required: true, trim: true, maxlength: 200 },
    slug:      { type: String, unique: true, trim: true, lowercase: true },
    excerpt:   { type: String, trim: true, maxlength: 300 },
    content:   { type: String },
    tag:       { type: String, trim: true, maxlength: 50 },
    author:    { type: String, default: "FBH Team", trim: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Title se auto slug banana
blogPostSchema.pre("save", function (next) {
  if (this.isModified("title") && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  }
  next();
});

export default mongoose.model("BlogPost", blogPostSchema);

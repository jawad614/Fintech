import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true, maxlength: 100 },
    company: { type: String, trim: true, maxlength: 100 },
    email:   { type: String, required: true, trim: true, lowercase: true },
    phone:   { type: String, trim: true, maxlength: 20 },
    service: {
      type: String,
      enum: ["implementation", "customization", "training", "consulting", "support", ""],
      default: "",
    },
    message: { type: String, required: true, maxlength: 1000 },
    status:  { type: String, enum: ["new", "read", "replied"], default: "new" },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);

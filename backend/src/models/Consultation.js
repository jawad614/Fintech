import mongoose from "mongoose";

const consultationSchema = new mongoose.Schema(
  {
    name:          { type: String, required: true, trim: true, maxlength: 100 },
    email:         { type: String, required: true, trim: true, lowercase: true },
    phone:         { type: String, trim: true },
    company:       { type: String, trim: true },
    inquiryType:   { type: String, required: true, enum: ["consultation", "training"] },
    service:       { type: String, trim: true },
    preferredDate: { type: Date },
    message:       { type: String, maxlength: 1000 },
    status:        { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Consultation", consultationSchema);

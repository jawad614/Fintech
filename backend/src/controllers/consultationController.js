import { validationResult } from "express-validator";
import Consultation from "../models/Consultation.js";
import { sendConsultationNotification, sendConsultationAutoReply } from "../services/emailService.js";

export const bookConsultation = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ success: false, errors: errors.array() });

  try {
    const consultation = await Consultation.create(req.body);

    Promise.all([sendConsultationNotification(consultation), sendConsultationAutoReply(consultation)])
      .catch(err => console.error("Email error:", err.message));

    return res.status(201).json({
      success: true,
      message: "Aapki booking ho gayi! Hamari team 24 ghante mein rabta karegi.",
      id: consultation._id,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllConsultations = async (req, res) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.inquiryType = type;

    const [data, total] = await Promise.all([
      Consultation.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit)),
      Consultation.countDocuments(filter),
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

export const updateConsultationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "confirmed", "cancelled"].includes(status))
      return res.status(400).json({ success: false, message: "Invalid status" });

    const consultation = await Consultation.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!consultation)
      return res.status(404).json({ success: false, message: "Record nahi mila" });

    return res.json({ success: true, data: consultation });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

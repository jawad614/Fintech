import { validationResult } from "express-validator";
import Contact from "../models/Contact.js";
import { sendContactNotification, sendContactAutoReply } from "../services/emailService.js";

export const submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ success: false, errors: errors.array() });

  try {
    const { name, company, email, phone, service, message } = req.body;
    const contact = await Contact.create({ name, company, email, phone, service, message });

    // Email errors form response block nahi karein
    Promise.all([sendContactNotification(contact), sendContactAutoReply(contact)])
      .catch(err => console.error("Email error:", err.message));

    return res.status(201).json({
      success: true,
      message: "Aapka message mil gaya! Hamari team jald rabta karegi.",
      id: contact._id,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllContacts = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const [data, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit)),
      Contact.countDocuments(filter),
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

export const updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["new", "read", "replied"].includes(status))
      return res.status(400).json({ success: false, message: "Invalid status" });

    const contact = await Contact.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!contact) return res.status(404).json({ success: false, message: "Contact nahi mila" });

    return res.json({ success: true, data: contact });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

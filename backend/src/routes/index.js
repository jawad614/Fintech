import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { body } from "express-validator";

import adminAuth from "../middleware/adminAuth.js";
import { submitContact, getAllContacts, updateContactStatus } from "../controllers/contactController.js";
import { getPosts, getPost, createPost, updatePost, deletePost } from "../controllers/blogController.js";
import { bookConsultation, getAllConsultations, updateConsultationStatus } from "../controllers/consultationController.js";
import { subscribe, getAllSubscribers } from "../controllers/subscriberController.js";

const router = Router();

const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Bahut zyada requests — 1 ghante baad try karein" },
  standardHeaders: true,
  legacyHeaders: false,
});

// ── Health ─────────────────────────────────────────────────
router.get("/health", (req, res) =>
  res.json({ success: true, message: "API chal rahi hai ✅", time: new Date() })
);

// ── Public: Contact form ───────────────────────────────────
router.post("/contact", formLimiter, [
  body("name").trim().notEmpty().withMessage("Naam zaroori hai").isLength({ max: 100 }),
  body("email").trim().isEmail().withMessage("Sahi email dein").normalizeEmail(),
  body("message").trim().notEmpty().withMessage("Message zaroori hai").isLength({ max: 1000 }),
  body("phone").optional().trim().isLength({ max: 20 }),
  body("company").optional().trim().isLength({ max: 100 }),
  body("service").optional().trim(),
], submitContact);

// ── Public: Blog ───────────────────────────────────────────
router.get("/blog", getPosts);
router.get("/blog/:slug", getPost);

// ── Public: Consultation booking ──────────────────────────
router.post("/consultation", formLimiter, [
  body("name").trim().notEmpty().withMessage("Naam zaroori hai"),
  body("email").trim().isEmail().withMessage("Sahi email dein").normalizeEmail(),
  body("inquiryType").isIn(["consultation", "training"]).withMessage("Type consultation ya training hona chahiye"),
  body("phone").optional().trim(),
  body("company").optional().trim(),
  body("message").optional().trim().isLength({ max: 1000 }),
], bookConsultation);

// ── Public: Newsletter ─────────────────────────────────────
router.post("/subscribe", subscribe);

// ── Admin: Contacts ────────────────────────────────────────
router.get("/admin/contacts", adminAuth, getAllContacts);
router.patch("/admin/contacts/:id/status", adminAuth, updateContactStatus);

// ── Admin: Blog CRUD ───────────────────────────────────────
router.get("/admin/blog", adminAuth, getPosts);
router.post("/admin/blog", adminAuth, [
  body("title").trim().notEmpty().withMessage("Title zaroori hai"),
  body("excerpt").optional().trim().isLength({ max: 300 }),
], createPost);
router.put("/admin/blog/:id", adminAuth, updatePost);
router.delete("/admin/blog/:id", adminAuth, deletePost);

// ── Admin: Consultations ───────────────────────────────────
router.get("/admin/consultations", adminAuth, getAllConsultations);
router.patch("/admin/consultations/:id/status", adminAuth, updateConsultationStatus);

// ── Admin: Subscribers ────────────────────────────────────
router.get("/admin/subscribers", adminAuth, getAllSubscribers);

export default router;

import nodemailer from "nodemailer";

const hasEmailConfig = () => !!(process.env.EMAIL_USER && process.env.EMAIL_PASS);

const createTransporter = () =>
  nodemailer.createTransporter({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === "true",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

const pkTime = () =>
  new Date().toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "full",
    timeStyle: "short",
  });

const serviceLabels = {
  implementation: "Odoo Implementation",
  customization: "Odoo Customization",
  training: "Odoo Training",
  consulting: "ERP Consulting",
  support: "Support & Maintenance",
};

const emailWrapper = (heading, body) => `
<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="margin:0;padding:20px;background:#f1f5f9;font-family:Arial,sans-serif">
  <div style="max-width:600px;margin:0 auto">
    <div style="background:linear-gradient(135deg,#1e3a5f,#2563eb);padding:28px 32px;border-radius:12px 12px 0 0">
      <p style="margin:0 0 4px;color:rgba(255,255,255,0.7);font-size:12px;text-transform:uppercase;letter-spacing:1px">Fintech Balance Horizon</p>
      <h2 style="margin:0;color:#fff;font-size:20px;font-weight:700">${heading}</h2>
    </div>
    <div style="background:#fff;padding:28px 32px;border:1px solid #e2e8f0;border-radius:0 0 12px 12px">${body}</div>
    <p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:16px">© ${new Date().getFullYear()} Fintech Balance Horizon · Pakistan</p>
  </div>
</body></html>`;

const row = (label, value) =>
  value
    ? `<tr>
        <td style="padding:9px 12px;color:#64748b;font-weight:600;font-size:13px;width:130px;vertical-align:top">${label}</td>
        <td style="padding:9px 12px;color:#1e293b;font-size:13px">${value}</td>
       </tr>`
    : "";

// ── Contact form: admin notification ──────────────────────
export const sendContactNotification = async (data) => {
  if (!hasEmailConfig()) return console.log("⚠️  Email skip (no config)");

  const service = serviceLabels[data.service] || null;

  const body = `
    <p style="color:#374151;margin:0 0 16px">Website pe naya contact form submission aaya hai:</p>
    <table style="width:100%;border-collapse:collapse;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px">
      ${row("👤 Naam", data.name)}
      ${row("🏢 Company", data.company)}
      ${row("📧 Email", `<a href="mailto:${data.email}" style="color:#2563eb">${data.email}</a>`)}
      ${row("📞 Phone", data.phone || null)}
      ${row("🛠️ Service", service)}
      ${row("💬 Message", `<span style="white-space:pre-wrap">${data.message}</span>`)}
    </table>
    <div style="margin-top:16px">
      <a href="mailto:${data.email}" style="display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600">↩ Reply karein</a>
    </div>
    <p style="margin-top:16px;padding:10px 14px;background:#eff6ff;border-radius:6px;color:#1d4ed8;font-size:12px">📅 ${pkTime()}</p>`;

  await createTransporter().sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    subject: `📬 Naya Contact: ${data.name}${service ? ` — ${service}` : ""}`,
    html: emailWrapper("📬 Naya Contact Form", body),
  });
};

// ── Contact form: user auto-reply ─────────────────────────
export const sendContactAutoReply = async (data) => {
  if (!hasEmailConfig()) return;

  const body = `
    <p style="color:#374151">As-salamu alaykum <strong>${data.name}</strong>,</p>
    <p style="color:#374151;margin-top:12px">Aapka message hamein mil gaya. Hamari team <strong>24 ghante ke andar</strong> rabta karegi.</p>
    <div style="margin:20px 0;padding:14px;background:#f8fafc;border-left:4px solid #2563eb;border-radius:0 8px 8px 0">
      <p style="margin:0 0 6px;color:#64748b;font-size:12px;font-weight:600">AAPKA MESSAGE:</p>
      <p style="margin:0;color:#374151;font-size:13px;white-space:pre-wrap">${data.message}</p>
    </div>
    <p style="color:#374151">Shukriya,<br><strong>Fintech Balance Horizon Team</strong></p>`;

  await createTransporter().sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: data.email,
    subject: "✅ Aapka message mil gaya — Fintech Balance Horizon",
    html: emailWrapper("Shukriya!", body),
  });
};

// ── Consultation: admin notification ──────────────────────
export const sendConsultationNotification = async (data) => {
  if (!hasEmailConfig()) return console.log("⚠️  Email skip (no config)");

  const typeLabel = data.inquiryType === "training" ? "🎓 Training Enrollment" : "📋 Consultation Booking";

  const body = `
    <p style="color:#374151;margin:0 0 16px">Naya <strong>${typeLabel}</strong> request:</p>
    <table style="width:100%;border-collapse:collapse;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px">
      ${row("👤 Naam", data.name)}
      ${row("🏢 Company", data.company)}
      ${row("📧 Email", `<a href="mailto:${data.email}" style="color:#2563eb">${data.email}</a>`)}
      ${row("📞 Phone", data.phone || null)}
      ${row("📌 Type", typeLabel)}
      ${row("🛠️ Service", data.service || null)}
      ${row("📅 Preferred Date", data.preferredDate ? new Date(data.preferredDate).toLocaleDateString("en-PK") : null)}
      ${row("💬 Message", data.message ? `<span style="white-space:pre-wrap">${data.message}</span>` : null)}
    </table>
    <div style="margin-top:16px">
      <a href="mailto:${data.email}" style="display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-size:13px;font-weight:600">↩ Reply karein</a>
    </div>
    <p style="margin-top:16px;padding:10px 14px;background:#eff6ff;border-radius:6px;color:#1d4ed8;font-size:12px">📅 ${pkTime()}</p>`;

  await createTransporter().sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    subject: `${typeLabel}: ${data.name}${data.company ? ` (${data.company})` : ""}`,
    html: emailWrapper(typeLabel, body),
  });
};

// ── Consultation: user auto-reply ─────────────────────────
export const sendConsultationAutoReply = async (data) => {
  if (!hasEmailConfig()) return;

  const isTraining = data.inquiryType === "training";
  const heading = isTraining ? "Training Enrollment Confirm!" : "Consultation Booking Confirm!";
  const nextStep = isTraining
    ? "Hamari training team aapse program details aur schedule share karegi."
    : "Hamara consultant 24 ghante mein milne ka waqt tay karega.";

  const body = `
    <p style="color:#374151">As-salamu alaykum <strong>${data.name}</strong>,</p>
    <p style="color:#374151;margin-top:12px">Aapki <strong>${isTraining ? "training enrollment" : "consultation"}</strong> request hamein mil gayi. Hamari team jald rabta karegi.</p>
    <div style="margin:20px 0;padding:14px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px">
      <p style="margin:0 0 4px;color:#166534;font-weight:700;font-size:13px">✅ Agla qadam:</p>
      <p style="margin:0;color:#15803d;font-size:13px">${nextStep}</p>
    </div>
    <p style="color:#374151">Shukriya,<br><strong>Fintech Balance Horizon Team</strong></p>`;

  await createTransporter().sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: data.email,
    subject: `✅ ${heading} — Fintech Balance Horizon`,
    html: emailWrapper(`🎉 ${heading}`, body),
  });
};

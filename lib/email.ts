import nodemailer from "nodemailer";

interface NotificationData {
  name: string;
  email: string;
  organization?: string;
  tier: string;
  referral?: string;
  message?: string;
  visitInterest?: boolean;
}

/**
 * Sends an email notification for a new expression of interest.
 *
 * Required env vars:
 *   SMTP_HOST
 *   SMTP_PORT
 *   SMTP_USER
 *   SMTP_PASSWORD
 *
 * Optional:
 *   NOTIFICATION_EMAIL (defaults to david@regen.network)
 */
export async function sendNotification(formData: NotificationData): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !port || !user || !pass) {
    console.warn(
      "SMTP env vars missing (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD). Skipping email notification."
    );
    return;
  }

  const to = process.env.NOTIFICATION_EMAIL || "david@regen.network";

  const transporter = nodemailer.createTransport({
    host,
    port: Number(port),
    secure: Number(port) === 465,
    auth: { user, pass },
  });

  const tierLabel =
    formData.tier === "individual"
      ? "Individual"
      : formData.tier === "institutional"
        ? "Institutional"
        : "Unsure";

  const body = [
    `New Buyers Circle Expression of Interest`,
    `==========================================`,
    ``,
    `Name:             ${formData.name}`,
    `Email:            ${formData.email}`,
    `Organization:     ${formData.organization || "N/A"}`,
    `Tier:             ${tierLabel}`,
    `Referral Source:   ${formData.referral || "N/A"}`,
    `Visit Interest:   ${formData.visitInterest ? "Yes" : "No"}`,
    ``,
    `Message:`,
    formData.message || "(none)",
  ].join("\n");

  await transporter.sendMail({
    from: user,
    to,
    subject: `New Buyers Circle EOI \u2014 ${tierLabel} \u2014 ${formData.name}`,
    text: body,
  });
}

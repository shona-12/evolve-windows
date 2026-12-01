import nodemailer from "nodemailer";

type EnquiryEmail = {
  id: string;
  name: string;
  email: string;
  mobile: string;
  city: string;
};

export async function sendEnquiryNotification(enquiry: EnquiryEmail) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const to = process.env.ENQUIRY_NOTIFICATION_EMAIL;

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_HOST and a valid SMTP_PORT are required");
  }
  if (!user || !password || !from || !to) {
    throw new Error(
      "SMTP_USER, SMTP_PASSWORD, SMTP_FROM, and ENQUIRY_NOTIFICATION_EMAIL are required",
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
  });

  await transporter.sendMail({
    from,
    to,
    subject: `New website enquiry (${enquiry.id})`,
    text: [
      "A new enquiry was submitted on the Evolve Windows website.",
      "",
      `Reference: ${enquiry.id}`,
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Mobile: ${enquiry.mobile}`,
      `City: ${enquiry.city}`,
    ].join("\n"),
  });
}

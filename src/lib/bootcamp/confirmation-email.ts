import nodemailer from "nodemailer";
import { participantSchema } from "./registration";

export const confirmationLeaseMs = 5 * 60_000;
export const confirmationRecipientSchema = participantSchema.pick({ fullName: true, email: true });

function smtpSettings() {
  const user = process.env.BOOTCAMP_SMTP_USER?.trim();
  const pass = process.env.BOOTCAMP_SMTP_PASS;
  const port = Number(process.env.BOOTCAMP_SMTP_PORT || 465);
  if (!user || !pass || !Number.isInteger(port) || port < 1 || port > 65535) return null;

  return {
    host: process.env.BOOTCAMP_SMTP_HOST?.trim() || "smtp.gmail.com",
    port,
    user,
    pass,
    from: process.env.BOOTCAMP_SMTP_FROM?.trim() || user,
  };
}

export function isBootcampMailConfigured() {
  return smtpSettings() !== null;
}

export function createBootcampMailer() {
  const settings = smtpSettings();
  if (!settings) return null;

  const { host, port, user, pass, from } = settings;
  const mailer = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 12000,
  });

  return async ({ fullName, email }: { fullName: string; email: string }) => {
    const result = await mailer.sendMail({
      from: { name: "180DC Case Series 2027 Committee", address: from },
      to: { name: fullName, address: email },
      subject: "Registration Confirmed: 180DC Case Series 2027 Consulting Bootcamp",
      text: [
        `Dear ${fullName},`,
        "",
        "Thank you so much for registering for the 180DC Case Series 2027 Consulting Bootcamp! We are pleased to inform you that all of your submitted documents have been verified, and your registration has been successfully confirmed.",
        "",
        "As your next step, please join the official participant group chat below so you don't miss any important announcements and updates:",
        "Group Chat: https://180dcugm.com/WAGConsultingBootcamp",
        "",
        "Once again, thank you for joining us—we look forward to welcoming you on board and seeing you at the bootcamp! 💚",
        "",
        "Best regards,",
        "180DC Case Series 2027 Committee",
        "180 Degrees Consulting Universitas Gadjah Mada",
      ].join("\n"),
    });
    if (!result.accepted.length) throw new Error("SMTP server did not accept the recipient.");
  };
}

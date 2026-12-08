import { Resend } from "resend";
import type { ContactFormValues } from "./validations";

export interface SendContactEmailResult {
  sent: boolean;
  configured: boolean;
  error?: string;
}

export async function sendContactEmail(
  payload: ContactFormValues
): Promise<SendContactEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return {
      sent: false,
      configured: false,
      error:
        "Email service is not configured yet. Add RESEND_API_KEY in your environment variables.",
    };
  }

  const resend = new Resend(apiKey);
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const toEmail = process.env.CONTACT_TO_EMAIL || "engineer.zaiba@gmail.com";

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: [
        `Name: ${payload.fullName}`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        "",
        "Message:",
        payload.message,
      ].join("\n"),
    });

    if (error) {
      return {
        sent: false,
        configured: true,
        error: error.message || "Failed to deliver email via Resend.",
      };
    }

    return {
      sent: true,
      configured: true,
    };
  } catch (err) {
    return {
      sent: false,
      configured: true,
      error:
        err instanceof Error
          ? err.message
          : "Unexpected error while sending email.",
    };
  }
}

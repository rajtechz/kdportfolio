import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Validation failed. Please check your inputs.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await sendContactEmail(parsed.data);

    if (!result.configured) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          message:
            "Email service credentials are not configured on the server. Set RESEND_API_KEY in .env.local or use the direct email fallback.",
        },
        { status: 503 }
      );
    }

    if (!result.sent) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message: result.error || "Unable to send message right now.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        message: "Thank you! Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }
}

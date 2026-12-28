import { NextResponse } from "next/server";
import { validateContactForm, type ContactFormValues } from "@/lib/validation";

/**
 * Contact inquiry endpoint.
 * Currently validates input and operates in demo mode so the form works cleanly
 * out of the box without exposing credentials.
 *
 * To enable real email delivery in production, install your preferred provider
 * (e.g., Resend or Nodemailer) and send the validated payload here using
 * environment variables defined in .env.local.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactFormValues>;

    const values: ContactFormValues = {
      name: String(body.name ?? ""),
      email: String(body.email ?? ""),
      phone: String(body.phone ?? ""),
      company: String(body.company ?? ""),
      service: String(body.service ?? ""),
      budget: String(body.budget ?? ""),
      message: String(body.message ?? ""),
    };

    const errors = validateContactForm(values);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    // Demo mode confirmation (replace this block with real email dispatch)
    return NextResponse.json(
      {
        ok: true,
        demo: true,
        message:
          "Thank you—your inquiry passed validation in demo mode. No email was sent yet; connect an email provider in src/app/api/contact/route.ts before launching.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not process your request right now. Please check your input and try again.",
      },
      { status: 500 }
    );
  }
}

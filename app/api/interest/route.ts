import { NextResponse } from "next/server";
import { z } from "zod";
import { appendToSheet } from "@/lib/googleSheets";
import { sendNotification } from "@/lib/email";

const interestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  organization: z.string().optional(),
  tier: z.enum(["individual", "institutional", "unsure"], {
    required_error: "Please select a membership tier",
  }),
  referral: z.string().optional(),
  message: z.string().optional(),
  visitInterest: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = interestSchema.parse(body);

    const timestamp = new Date().toISOString();

    // Run Google Sheets and email independently so one failing doesn't block the other
    const sheetPromise = appendToSheet([
      timestamp,
      data.name,
      data.email,
      data.organization ?? "",
      data.tier,
      data.referral ?? "",
      data.message ?? "",
      data.visitInterest ? "Yes" : "No",
    ]).catch((err) => {
      console.error("Google Sheets error:", err);
    });

    const emailPromise = sendNotification({
      name: data.name,
      email: data.email,
      organization: data.organization,
      tier: data.tier,
      referral: data.referral,
      message: data.message,
      visitInterest: data.visitInterest,
    }).catch((err) => {
      console.error("Email notification error:", err);
    });

    await Promise.allSettled([sheetPromise, emailPromise]);

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: err.errors },
        { status: 400 }
      );
    }

    console.error("Interest API error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

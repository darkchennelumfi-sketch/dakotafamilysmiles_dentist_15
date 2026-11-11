import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/forms";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = appointmentSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again." },
      { status: 422 },
    );
  }

  // The practice's scheduling system is not connected in this build.
  // The request is accepted here and the visitor is directed to call for a confirmed time.
  return NextResponse.json({ ok: true });
}

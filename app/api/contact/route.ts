import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await req.json()
      : Object.fromEntries(await req.formData());

    const name = String(data?.name || "").trim();
    const phone = String(data?.phone || "").trim();
    const ageGroup = String(data?.ageGroup || "").trim();
    const centre = String(data?.centre || "").trim();

    if (!name || !phone || !ageGroup || !centre) {
      return NextResponse.json(
        {
          success: false,
          error: "Please fill in Name, Phone, Age Group, and Centre.",
        },
        { status: 400 }
      );
    }

    // In production, integrate email/CRM provider (Destination: ram@bssfc.in)
    console.log("Trial booking received for BSSFC:", {
      name,
      phone,
      ageGroup,
      centre,
      email: data?.email || null,
      message: data?.message || null,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for booking a free trial! Our coordinator will call you back shortly.",
        expectedCallback: "Within 4 working hours (9:00 AM – 7:00 PM IST, Mon–Sat)",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit trial booking. Please call (+91) 95910 69293.",
      },
      { status: 500 }
    );
  }
}

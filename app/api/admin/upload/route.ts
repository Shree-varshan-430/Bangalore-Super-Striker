import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { saveUploadedFile } from "@/lib/contentStore";

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Clean filename
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const uniqueFilename = `${Date.now()}-${safeName}`;

    const publicUrl = await saveUploadedFile(
      uniqueFilename,
      buffer,
      file.type || "application/octet-stream"
    );
    return NextResponse.json({ success: true, url: publicUrl });
  } catch (error) {
    console.error("Upload error:", error);
    const code = (error as NodeJS.ErrnoException)?.code;
    const message =
      code === "EROFS" || code === "EACCES" || code === "EPERM"
        ? "Cannot upload files in a read-only hosting environment. Please upload locally and redeploy."
        : "Failed to upload file";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import fs from "fs";
import path from "path";

const popupFilePath = path.join(process.cwd(), "content", "popup-ad.json");

export interface PopupAdConfig {
  enabled: boolean;
  image: string;
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
  updatedAt?: string;
}

function getPopupAd(): PopupAdConfig {
  try {
    if (fs.existsSync(popupFilePath)) {
      return JSON.parse(fs.readFileSync(popupFilePath, "utf8"));
    }
  } catch (err) {
    console.error("Error reading popup-ad.json:", err);
  }
  return {
    enabled: false,
    image: "",
    title: "",
    ctaLabel: "",
    ctaHref: "",
  };
}

function savePopupAd(data: PopupAdConfig) {
  fs.writeFileSync(popupFilePath, JSON.stringify(data, null, 2), "utf8");
}

export async function GET() {
  return NextResponse.json(getPopupAd());
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const existing = getPopupAd();

    const updated: PopupAdConfig = {
      enabled: body.enabled !== undefined ? Boolean(body.enabled) : existing.enabled,
      image: body.image !== undefined ? String(body.image).trim() : existing.image,
      title: body.title !== undefined ? String(body.title).trim() : existing.title,
      ctaLabel: body.ctaLabel !== undefined ? String(body.ctaLabel).trim() : existing.ctaLabel,
      ctaHref: body.ctaHref !== undefined ? String(body.ctaHref).trim() : existing.ctaHref,
      updatedAt: new Date().toISOString(),
    };

    savePopupAd(updated);
    return NextResponse.json({ success: true, popupAd: updated });
  } catch (error) {
    console.error("Error saving popup-ad.json:", error);
    return NextResponse.json({ error: "Failed to save popup ad settings" }, { status: 500 });
  }
}

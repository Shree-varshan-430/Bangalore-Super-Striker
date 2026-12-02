import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { readJsonContent, writeJsonContent } from "@/lib/contentStore";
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

const DEFAULT_POPUP: PopupAdConfig = {
  enabled: false,
  image: "",
  title: "",
  ctaLabel: "",
  ctaHref: "",
};

async function getPopupAd(): Promise<PopupAdConfig> {
  return await readJsonContent<PopupAdConfig>("popup-ad", popupFilePath, DEFAULT_POPUP);
}

async function savePopupAd(data: PopupAdConfig) {
  await writeJsonContent("popup-ad", popupFilePath, data);
}

export async function GET() {
  return NextResponse.json(await getPopupAd(), {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const existing = await getPopupAd();

    const updated: PopupAdConfig = {
      enabled: body.enabled !== undefined ? Boolean(body.enabled) : existing.enabled,
      image: body.image !== undefined ? String(body.image).trim() : existing.image,
      title: body.title !== undefined ? String(body.title).trim() : existing.title,
      ctaLabel: body.ctaLabel !== undefined ? String(body.ctaLabel).trim() : existing.ctaLabel,
      ctaHref: body.ctaHref !== undefined ? String(body.ctaHref).trim() : existing.ctaHref,
      updatedAt: new Date().toISOString(),
    };

    await savePopupAd(updated);
    return NextResponse.json({ success: true, popupAd: updated });
  } catch (error) {
    console.error("Error saving popup-ad.json:", error);
    return NextResponse.json({ error: "Failed to save popup ad settings" }, { status: 500 });
  }
}

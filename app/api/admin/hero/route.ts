import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { readJsonContent, writeJsonContent } from "@/lib/contentStore";
import path from "path";

const heroFilePath = path.join(process.cwd(), "content", "hero.json");

export interface HeroSlideRecord {
  id: number | string;
  image: string;
  eyebrow: string;
  heading: string;
  body: string;
  cta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  isAd?: boolean;
  active?: boolean;
  objectPosition?: string;
}

async function getHeroSlides(): Promise<HeroSlideRecord[]> {
  return await readJsonContent<HeroSlideRecord[]>("hero", heroFilePath, []);
}

async function saveHeroSlides(data: HeroSlideRecord[]) {
  await writeJsonContent("hero", heroFilePath, data);
}

export async function GET() {
  const slides = await getHeroSlides();
  return NextResponse.json(slides, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { image, eyebrow, heading, body: bodyText, cta, secondaryCta, isAd, active, objectPosition } = body;

    if (!image || !heading) {
      return NextResponse.json(
        { error: "Image and heading are required" },
        { status: 400 }
      );
    }

    const slides = await getHeroSlides();
    const newSlide: HeroSlideRecord = {
      id: `ad-${Date.now()}`,
      image: image.trim(),
      eyebrow: eyebrow?.trim() || "BSSFC Advertisement",
      heading: heading.trim(),
      body: bodyText?.trim() || "",
      cta: {
        label: cta?.label?.trim() || "Learn More",
        href: cta?.href?.trim() || "/contact",
      },
      secondaryCta: secondaryCta?.label
        ? {
            label: secondaryCta.label.trim(),
            href: secondaryCta.href?.trim() || "/contact",
          }
        : undefined,
      isAd: isAd ?? true,
      active: active ?? true,
      objectPosition: objectPosition?.trim() || "object-cover object-[center_top]",
    };

    // New advertisements default to top of carousel
    const updated = [newSlide, ...slides];
    await saveHeroSlides(updated);

    return NextResponse.json({ success: true, slide: newSlide }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to add advertisement" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, image, eyebrow, heading, body: bodyText, cta, secondaryCta, isAd, active, objectPosition, slidesOrder } = body;

    // Handle full re-order if provided
    if (Array.isArray(slidesOrder)) {
      await saveHeroSlides(slidesOrder);
      return NextResponse.json({ success: true, count: slidesOrder.length });
    }

    if (!id) {
      return NextResponse.json({ error: "Slide ID is required" }, { status: 400 });
    }

    const slides = await getHeroSlides();
    const idx = slides.findIndex((s) => String(s.id) === String(id));
    if (idx === -1) {
      return NextResponse.json({ error: "Slide not found" }, { status: 404 });
    }

    slides[idx] = {
      ...slides[idx],
      image: image ? image.trim() : slides[idx].image,
      eyebrow: eyebrow !== undefined ? eyebrow.trim() : slides[idx].eyebrow,
      heading: heading ? heading.trim() : slides[idx].heading,
      body: bodyText !== undefined ? bodyText.trim() : slides[idx].body,
      cta: cta ? { label: cta.label?.trim() || "Learn More", href: cta.href?.trim() || "/contact" } : slides[idx].cta,
      secondaryCta: secondaryCta !== undefined ? secondaryCta : slides[idx].secondaryCta,
      isAd: isAd !== undefined ? isAd : slides[idx].isAd,
      active: active !== undefined ? active : slides[idx].active,
      objectPosition: objectPosition !== undefined ? objectPosition.trim() : slides[idx].objectPosition,
    };

    await saveHeroSlides(slides);
    return NextResponse.json({ success: true, slide: slides[idx] });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to update advertisement" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Slide ID is required" }, { status: 400 });
    }

    const slides = await getHeroSlides();
    const filtered = slides.filter((s) => String(s.id) !== String(id));

    if (filtered.length === slides.length) {
      return NextResponse.json({ error: "Slide not found" }, { status: 404 });
    }

    await saveHeroSlides(filtered);
    return NextResponse.json({ success: true, remaining: filtered.length });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to delete advertisement" },
      { status: 500 }
    );
  }
}

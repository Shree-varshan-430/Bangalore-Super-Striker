import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { sortByDateDesc } from "@/lib/sortByDate";
import { readJsonContent, writeJsonContent } from "@/lib/contentStore";
import path from "path";

const newsFilePath = path.join(process.cwd(), "content", "news.json");
const achFilePath = path.join(process.cwd(), "content", "achievements.json");

async function getNewsList(): Promise<any[]> {
  const list = await readJsonContent<any[]>("news", newsFilePath, []);
  if (list.length > 0) return list;
  return await readJsonContent<any[]>("news-legacy", achFilePath, []);
}

async function saveNewsList(list: any[]) {
  const sorted = sortByDateDesc(list);
  await writeJsonContent("news", newsFilePath, sorted);
  // Keep achievements.json synchronized locally (no-op in Blobs if unneeded)
  if (!process.env.NETLIFY_BLOBS_CONTEXT) {
    await writeJsonContent("news-legacy", achFilePath, sorted);
  }
}

export async function GET() {
  const news = sortByDateDesc(await getNewsList());
  return NextResponse.json(news, {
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
    const { title, tag, excerpt, content, image, date, source, readTime } = body;

    if (!title || !excerpt) {
      return NextResponse.json({ error: "Title and excerpt are required" }, { status: 400 });
    }

    const news = await getNewsList();
    const nextId = news.length > 0 ? Math.max(...news.map((n) => Number(n.id) || 0)) + 1 : 1;

    const newArticle = {
      id: nextId,
      title: title.trim(),
      source: source?.trim() || "BSSFC Match Centre",
      date: date || new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      tag: tag?.trim() || "Club News",
      excerpt: excerpt.trim(),
      url: `/blogs/${nextId}`,
      image: image || "/assets/imgs/clubs/news-scouting.jpg",
      imageAlt: title.trim(),
      readTime: readTime || "3 min read",
      content: Array.isArray(content) && content.length > 0 ? content : [excerpt.trim()],
      highlights: body.highlights || [],
      quote: body.quote || null,
      createdAt: new Date().toISOString(),
      featured: true,
    };

    // Prepend to top so newest article immediately becomes #1
    const updatedNews = [newArticle, ...news];
    await saveNewsList(updatedNews);

    return NextResponse.json({ success: true, article: newArticle });
  } catch (error) {
    console.error("Error creating news article:", error);
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, title, tag, excerpt, content, image, date, source, readTime } = body;

    if (!id) {
      return NextResponse.json({ error: "Article ID is required" }, { status: 400 });
    }

    const news = await getNewsList();
    const index = news.findIndex((item) => String(item.id) === String(id));
    if (index === -1) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    news[index] = {
      ...news[index],
      title: title?.trim() ?? news[index].title,
      tag: tag?.trim() ?? news[index].tag,
      excerpt: excerpt?.trim() ?? news[index].excerpt,
      content: Array.isArray(content) ? content : news[index].content,
      image: image ?? news[index].image,
      date: date ?? news[index].date,
      source: source?.trim() ?? news[index].source,
      readTime: readTime ?? news[index].readTime,
      highlights: body.highlights ?? news[index].highlights,
      quote: body.quote ?? news[index].quote,
    };

    await saveNewsList(news);
    return NextResponse.json({ success: true, article: news[index] });
  } catch (error) {
    console.error("Error updating news article:", error);
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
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
      return NextResponse.json({ error: "Article ID is required" }, { status: 400 });
    }

    const news = await getNewsList();
    const filtered = news.filter((item) => String(item.id) !== String(id));
    await saveNewsList(filtered);

    return NextResponse.json({ success: true, message: "Article deleted" });
  } catch (error: any) {
    console.error("Error deleting news article:", error);
    const isReadOnly = error?.code === "EROFS" || error?.code === "EACCES";
    return NextResponse.json(
      {
        error: isReadOnly
          ? "Live Netlify filesystem is read-only. Delete/edit locally or move to Plesk/VPS for live Admin writes."
          : "Failed to delete article",
      },
      { status: 500 }
    );
  }
}

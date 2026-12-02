import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { readJsonContent, writeJsonContent } from "@/lib/contentStore";
import path from "path";

const fixturesFilePath = path.join(process.cwd(), "content", "fixtures.json");

async function getFixtures(): Promise<any> {
  return await readJsonContent<any>("fixtures", fixturesFilePath, { lastResult: {}, nextMatch: null });
}

async function saveFixtures(data: any) {
  await writeJsonContent("fixtures", fixturesFilePath, data);
}

export async function GET() {
  const data = await getFixtures();
  return NextResponse.json(data, {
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
    const data = await getFixtures();

    data.lastResult = {
      ...data.lastResult,
      competition: body.competition ?? data.lastResult.competition,
      date: body.date ?? data.lastResult.date,
      homeTeam: body.homeTeam ?? data.lastResult.homeTeam,
      homeScore: Number(body.homeScore ?? data.lastResult.homeScore),
      awayTeam: body.awayTeam ?? data.lastResult.awayTeam,
      awayScore: Number(body.awayScore ?? data.lastResult.awayScore),
      homeCrest: body.homeCrest ?? data.lastResult.homeCrest,
      awayCrest: body.awayCrest ?? data.lastResult.awayCrest,
      resultBadge: body.resultBadge ?? data.lastResult.resultBadge,
      reportUrl: body.reportUrl ?? data.lastResult.reportUrl,
      location: body.location ?? data.lastResult.location,
      sourceUrl: body.sourceUrl ?? data.lastResult.sourceUrl,
    };

    if (body.nextMatch !== undefined) {
      data.nextMatch = {
        ...data.nextMatch,
        ...body.nextMatch,
      };
    }

    if (body.broadcast !== undefined) {
      data.broadcast = {
        ...data.broadcast,
        ...body.broadcast,
      };
    }

    await saveFixtures(data);
    return NextResponse.json({ success: true, fixtures: data });
  } catch (error) {
    console.error("Error updating fixtures:", error);
    return NextResponse.json({ error: "Failed to update match results" }, { status: 500 });
  }
}

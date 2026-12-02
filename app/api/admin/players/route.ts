import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { readJsonContent, writeJsonContent } from "@/lib/contentStore";
import path from "path";

const playersFilePath = path.join(process.cwd(), "content", "players.json");

export interface PlayerRecord {
  id: number;
  name: string;
  number: string;
  isCaptain?: boolean;
  squadTier: string;
  category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
  position: string;
  bio: string;
  nationality: string;
  dob?: string;
  image: string;
}

async function getPlayers(): Promise<PlayerRecord[]> {
  return await readJsonContent<PlayerRecord[]>("players", playersFilePath, []);
}

async function savePlayers(data: PlayerRecord[]) {
  await writeJsonContent("players", playersFilePath, data);
}

export async function GET() {
  const authed = await isAuthenticated();
  const players = await getPlayers();
  // Strip Date of Birth for unauthenticated/public requests so DOB stays admin-only
  const payload = authed
    ? players
    : players.map(({ dob: _dob, ...publicFields }) => publicFields);
  return NextResponse.json(payload, {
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
    const { name, number, isCaptain, squadTier, category, position, bio, nationality, dob, image } = body;

    if (!number || !String(number).trim()) {
      return NextResponse.json({ error: "Jersey number is required" }, { status: 400 });
    }

    const validCategory =
      category === "SENIOR SQUAD" || category === "DEVELOPMENT SQUAD" || category === "YOUTH ACADEMY"
        ? category
        : "DEVELOPMENT SQUAD";

    let players = await getPlayers();
    const nextId =
      players.length > 0 ? Math.max(...players.map((p) => Number(p.id) || 0)) + 1 : 1;

    const formattedNumber = String(number).trim().padStart(2, "0");
    const makeCaptain = Boolean(isCaptain);

    if (makeCaptain) {
      players = players.map((p) =>
        p.category === validCategory ? { ...p, isCaptain: false } : p
      );
    }

    const newPlayer: PlayerRecord = {
      id: nextId,
      name: name?.trim() || `Player #${formattedNumber}`,
      number: formattedNumber,
      isCaptain: makeCaptain,
      squadTier: squadTier?.trim() || (validCategory === "SENIOR SQUAD" ? "Senior First Team" : validCategory === "YOUTH ACADEMY" ? "Youth Academy" : "Development Squad"),
      category: validCategory,
      position: position?.trim() || "Squad Athlete",
      bio: bio?.trim() || "Registered Bangalore Super Strikers FC athlete developing through structured squad training and competitive match circuits.",
      nationality: nationality?.trim() || "India",
      dob: dob ? String(dob).trim() : "",
      image: image?.trim() || "/assets/imgs/clubs/Player1.jpeg",
    };

    const updated = [newPlayer, ...players];
    await savePlayers(updated);

    return NextResponse.json({ success: true, player: newPlayer });
  } catch (error) {
    console.error("Error creating player:", error);
    return NextResponse.json({ error: "Failed to create player profile" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, name, number, isCaptain, squadTier, category, position, bio, nationality, dob, image } = body;

    if (id === undefined || id === null) {
      return NextResponse.json({ error: "Player ID is required" }, { status: 400 });
    }

    let players = await getPlayers();
    const index = players.findIndex((item) => Number(item.id) === Number(id));

    if (index === -1) {
      return NextResponse.json({ error: "Player profile not found" }, { status: 404 });
    }

    const existing = players[index];
    const targetCategory =
      category === "SENIOR SQUAD" || category === "DEVELOPMENT SQUAD" || category === "YOUTH ACADEMY"
        ? category
        : existing.category;
    const formattedNumber = number !== undefined ? String(number).trim().padStart(2, "0") : existing.number;
    const nextCaptain = isCaptain !== undefined ? Boolean(isCaptain) : Boolean(existing.isCaptain);

    if (nextCaptain) {
      players = players.map((p) =>
        p.category === targetCategory && Number(p.id) !== Number(id)
          ? { ...p, isCaptain: false }
          : p
      );
    }

    players[index] = {
      ...existing,
      name: name?.trim() !== undefined ? name.trim() : existing.name,
      number: formattedNumber,
      isCaptain: nextCaptain,
      squadTier: squadTier?.trim() || existing.squadTier,
      category: targetCategory,
      position: position?.trim() !== undefined ? position.trim() : existing.position,
      bio: bio?.trim() !== undefined ? bio.trim() : existing.bio,
      nationality: nationality?.trim() || existing.nationality,
      dob: dob !== undefined ? String(dob).trim() : existing.dob || "",
      image: image?.trim() || existing.image,
    };

    await savePlayers(players);

    return NextResponse.json({ success: true, player: players[index] });
  } catch (error) {
    console.error("Error updating player:", error);
    return NextResponse.json({ error: "Failed to update player profile" }, { status: 500 });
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
      return NextResponse.json({ error: "Player ID is required" }, { status: 400 });
    }

    const players = await getPlayers();
    const filtered = players.filter((item) => Number(item.id) !== Number(id));
    await savePlayers(filtered);

    return NextResponse.json({ success: true, message: "Player profile deleted successfully" });
  } catch (error) {
    console.error("Error deleting player:", error);
    return NextResponse.json({ error: "Failed to delete player profile" }, { status: 500 });
  }
}

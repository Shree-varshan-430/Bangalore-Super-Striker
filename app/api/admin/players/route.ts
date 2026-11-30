import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import fs from "fs";
import path from "path";

const playersFilePath = path.join(process.cwd(), "content", "players.json");

export interface PlayerRecord {
  id: number;
  name: string;
  number: string;
  squadTier: string;
  category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
  position: string;
  bio: string;
  nationality: string;
  image: string;
}

function getPlayers(): PlayerRecord[] {
  try {
    if (fs.existsSync(playersFilePath)) {
      return JSON.parse(fs.readFileSync(playersFilePath, "utf8"));
    }
  } catch (err) {
    console.error("Error reading players file:", err);
  }
  return [];
}

function savePlayers(data: PlayerRecord[]) {
  fs.writeFileSync(playersFilePath, JSON.stringify(data, null, 2), "utf8");
}

export async function GET() {
  const players = getPlayers();
  return NextResponse.json(players);
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, number, squadTier, category, position, bio, nationality, image } = body;

    if (!number || !String(number).trim()) {
      return NextResponse.json({ error: "Jersey number is required" }, { status: 400 });
    }

    const validCategory =
      category === "SENIOR SQUAD" || category === "DEVELOPMENT SQUAD" || category === "YOUTH ACADEMY"
        ? category
        : "DEVELOPMENT SQUAD";

    const players = getPlayers();
    const nextId =
      players.length > 0 ? Math.max(...players.map((p) => Number(p.id) || 0)) + 1 : 1;

    const formattedNumber = String(number).trim().padStart(2, "0");

    const newPlayer: PlayerRecord = {
      id: nextId,
      name: name?.trim() || `Player #${formattedNumber}`,
      number: formattedNumber,
      squadTier: squadTier?.trim() || (validCategory === "SENIOR SQUAD" ? "Senior First Team" : validCategory === "YOUTH ACADEMY" ? "Youth Academy" : "Development Squad"),
      category: validCategory,
      position: position?.trim() || "Squad Athlete",
      bio: bio?.trim() || "Registered Bangalore Super Strikers FC athlete developing through structured squad training and competitive match circuits.",
      nationality: nationality?.trim() || "India",
      image: image?.trim() || "/assets/imgs/clubs/Player1.jpeg",
    };

    const updated = [newPlayer, ...players];
    savePlayers(updated);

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
    const { id, name, number, squadTier, category, position, bio, nationality, image } = body;

    if (id === undefined || id === null) {
      return NextResponse.json({ error: "Player ID is required" }, { status: 400 });
    }

    const players = getPlayers();
    const index = players.findIndex((item) => Number(item.id) === Number(id));

    if (index === -1) {
      return NextResponse.json({ error: "Player profile not found" }, { status: 404 });
    }

    const existing = players[index];
    const formattedNumber = number !== undefined ? String(number).trim().padStart(2, "0") : existing.number;

    players[index] = {
      ...existing,
      name: name?.trim() !== undefined ? name.trim() : existing.name,
      number: formattedNumber,
      squadTier: squadTier?.trim() || existing.squadTier,
      category:
        category === "SENIOR SQUAD" || category === "DEVELOPMENT SQUAD" || category === "YOUTH ACADEMY"
          ? category
          : existing.category,
      position: position?.trim() !== undefined ? position.trim() : existing.position,
      bio: bio?.trim() !== undefined ? bio.trim() : existing.bio,
      nationality: nationality?.trim() || existing.nationality,
      image: image?.trim() || existing.image,
    };

    savePlayers(players);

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

    const players = getPlayers();
    const filtered = players.filter((item) => Number(item.id) !== Number(id));
    savePlayers(filtered);

    return NextResponse.json({ success: true, message: "Player profile deleted successfully" });
  } catch (error) {
    console.error("Error deleting player:", error);
    return NextResponse.json({ error: "Failed to delete player profile" }, { status: 500 });
  }
}

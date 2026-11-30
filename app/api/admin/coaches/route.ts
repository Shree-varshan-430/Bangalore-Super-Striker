import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import fs from "fs";
import path from "path";

const coachesFilePath = path.join(process.cwd(), "content", "coaches.json");

export interface CoachRecord {
  id: number;
  name: string;
  role: string;
  department: string;
  credential: string;
  image: string;
  bio: string;
  order: number;
}

function getCoaches(): CoachRecord[] {
  try {
    if (fs.existsSync(coachesFilePath)) {
      const data: CoachRecord[] = JSON.parse(fs.readFileSync(coachesFilePath, "utf8"));
      return data.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
    }
  } catch (err) {
    console.error("Error reading coaches file:", err);
  }
  return [];
}

function saveCoaches(data: CoachRecord[]) {
  fs.writeFileSync(coachesFilePath, JSON.stringify(data, null, 2), "utf8");
}

export async function GET() {
  const coaches = getCoaches();
  return NextResponse.json(coaches);
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, role, department, credential, image, bio, order } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Coach name is required" }, { status: 400 });
    }
    if (!role || !role.trim()) {
      return NextResponse.json({ error: "Coach role is required" }, { status: 400 });
    }

    const coaches = getCoaches();
    const nextId =
      coaches.length > 0 ? Math.max(...coaches.map((c) => Number(c.id) || 0)) + 1 : 1;

    const newCoach: CoachRecord = {
      id: nextId,
      name: name.trim(),
      role: role.trim(),
      department: department?.trim() || "COACHING FACULTY",
      credential: credential?.trim() || "AIFF Certified Coach",
      image: image?.trim() || "/assets/imgs/coaches/coach-1.png",
      bio: bio?.trim() || "Dedicated BSSFC coaching mentor guiding technical and athletic development for academy athletes.",
      order: order !== undefined && !isNaN(Number(order)) ? Number(order) : coaches.length + 1,
    };

    const updated = [...coaches, newCoach].sort((a, b) => a.order - b.order);
    saveCoaches(updated);

    return NextResponse.json({ success: true, coach: newCoach });
  } catch (error) {
    console.error("Error creating coach:", error);
    return NextResponse.json({ error: "Failed to create coach profile" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, name, role, department, credential, image, bio, order } = body;

    if (id === undefined || id === null) {
      return NextResponse.json({ error: "Coach ID is required" }, { status: 400 });
    }

    const coaches = getCoaches();
    const index = coaches.findIndex((item) => Number(item.id) === Number(id));

    if (index === -1) {
      return NextResponse.json({ error: "Coach profile not found" }, { status: 404 });
    }

    const existing = coaches[index];

    coaches[index] = {
      ...existing,
      name: name?.trim() || existing.name,
      role: role?.trim() || existing.role,
      department: department?.trim() || existing.department,
      credential: credential?.trim() || existing.credential,
      image: image?.trim() || existing.image,
      bio: bio?.trim() || existing.bio,
      order: order !== undefined && !isNaN(Number(order)) ? Number(order) : existing.order,
    };

    coaches.sort((a, b) => a.order - b.order);
    saveCoaches(coaches);

    return NextResponse.json({ success: true, coach: coaches[index] });
  } catch (error) {
    console.error("Error updating coach:", error);
    return NextResponse.json({ error: "Failed to update coach profile" }, { status: 500 });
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
      return NextResponse.json({ error: "Coach ID is required" }, { status: 400 });
    }

    const coaches = getCoaches();
    const filtered = coaches.filter((item) => Number(item.id) !== Number(id));
    saveCoaches(filtered);

    return NextResponse.json({ success: true, message: "Coach profile deleted successfully" });
  } catch (error) {
    console.error("Error deleting coach:", error);
    return NextResponse.json({ error: "Failed to delete coach profile" }, { status: 500 });
  }
}

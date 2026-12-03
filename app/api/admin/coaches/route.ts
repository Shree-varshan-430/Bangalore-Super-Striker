import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { readJsonContent, writeJsonContent } from "@/lib/contentStore";
import path from "path";

const coachesFilePath = path.join(process.cwd(), "content", "coaches.json");
const COACHES_STORE_KEY = "coaches";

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

async function getCoaches(): Promise<CoachRecord[]> {
  const data = await readJsonContent<CoachRecord[]>(COACHES_STORE_KEY, coachesFilePath, []);
  return data
    .map((coach) =>
      coach.image === "/api/uploads/1796211809909-cOACH_4.png"
        ? { ...coach, image: "/assets/imgs/coaches/miruthika-v2.png" }
        : coach
    )
    .sort(
      (a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || Number(a.id) - Number(b.id)
    );
}

async function saveCoaches(data: CoachRecord[]) {
  await writeJsonContent(COACHES_STORE_KEY, coachesFilePath, data);
}

function reorderCoaches(
  coaches: CoachRecord[],
  targetId: number,
  requestedOrder: number
): CoachRecord[] {
  const sorted = [...coaches].sort(
    (a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || Number(a.id) - Number(b.id)
  );
  const targetIdx = sorted.findIndex((c) => Number(c.id) === Number(targetId));
  if (targetIdx === -1) {
    return sorted.map((c, idx) => ({ ...c, order: idx + 1 }));
  }

  const [target] = sorted.splice(targetIdx, 1);
  const clampedIndex = Math.max(0, Math.min(sorted.length, Math.round(requestedOrder) - 1));
  sorted.splice(clampedIndex, 0, target);

  return sorted.map((c, idx) => ({ ...c, order: idx + 1 }));
}

function getWriteErrorMessage(error: unknown, fallback: string): string {
  const code = (error as NodeJS.ErrnoException)?.code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    return "Cannot save changes in a read-only hosting environment. Please update locally and redeploy.";
  }
  return fallback;
}

export async function GET() {
  const coaches = await getCoaches();
  return NextResponse.json(coaches, {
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
    const { name, role, department, credential, image, bio, order } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Coach name is required" }, { status: 400 });
    }
    if (!role || !role.trim()) {
      return NextResponse.json({ error: "Coach role is required" }, { status: 400 });
    }

    const coaches = await getCoaches();
    const nextId =
      coaches.length > 0 ? Math.max(...coaches.map((c) => Number(c.id) || 0)) + 1 : 1;

    const requestedOrder =
      order !== undefined && !isNaN(Number(order)) && Number(order) >= 1
        ? Number(order)
        : coaches.length + 1;

    const newCoach: CoachRecord = {
      id: nextId,
      name: name.trim(),
      role: role.trim(),
      department: department?.trim() || "COACHING FACULTY",
      credential: credential?.trim() || "AIFF Certified Coach",
      image: image?.trim() || "/assets/imgs/coaches/coach-1.png",
      bio: bio?.trim() || "Dedicated BSSFC coaching mentor guiding technical and athletic development for academy athletes.",
      order: requestedOrder,
    };

    const updated = reorderCoaches([...coaches, newCoach], nextId, requestedOrder);
    await saveCoaches(updated);

    const savedCoach = updated.find((c) => c.id === nextId) || newCoach;
    return NextResponse.json({ success: true, coach: savedCoach, coaches: updated });
  } catch (error) {
    console.error("Error creating coach:", error);
    return NextResponse.json(
      { error: getWriteErrorMessage(error, "Failed to create coach profile") },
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
    const { id, name, role, department, credential, image, bio, order } = body;

    if (id === undefined || id === null) {
      return NextResponse.json({ error: "Coach ID is required" }, { status: 400 });
    }

    const coaches = await getCoaches();
    const index = coaches.findIndex((item) => Number(item.id) === Number(id));

    if (index === -1) {
      return NextResponse.json({ error: "Coach profile not found" }, { status: 404 });
    }

    const existing = coaches[index];
    const requestedOrder =
      order !== undefined && !isNaN(Number(order)) && Number(order) >= 1
        ? Number(order)
        : existing.order;

    coaches[index] = {
      ...existing,
      name: name?.trim() || existing.name,
      role: role?.trim() || existing.role,
      department: department?.trim() || existing.department,
      credential: credential?.trim() || existing.credential,
      image: image?.trim() || existing.image,
      bio: bio?.trim() || existing.bio,
      order: requestedOrder,
    };

    const reordered = reorderCoaches(coaches, Number(id), requestedOrder);
    await saveCoaches(reordered);

    const savedCoach = reordered.find((c) => Number(c.id) === Number(id)) || coaches[index];
    return NextResponse.json({ success: true, coach: savedCoach, coaches: reordered });
  } catch (error) {
    console.error("Error updating coach:", error);
    return NextResponse.json(
      { error: getWriteErrorMessage(error, "Failed to update coach profile") },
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
      return NextResponse.json({ error: "Coach ID is required" }, { status: 400 });
    }

    const coaches = await getCoaches();
    const filtered = coaches
      .filter((item) => Number(item.id) !== Number(id))
      .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999))
      .map((item, idx) => ({ ...item, order: idx + 1 }));
    await saveCoaches(filtered);

    return NextResponse.json({ success: true, message: "Coach profile deleted successfully", coaches: filtered });
  } catch (error) {
    console.error("Error deleting coach:", error);
    return NextResponse.json(
      { error: getWriteErrorMessage(error, "Failed to delete coach profile") },
      { status: 500 }
    );
  }
}

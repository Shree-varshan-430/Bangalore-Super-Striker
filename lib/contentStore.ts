import fs from "fs";
import path from "path";
import { getStore } from "@netlify/blobs";

const STORE_NAME = "bssfc-content";
const UPLOADS_STORE_NAME = "bssfc-uploads";

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
    ),
  ]);
}

function hasNetlifyBlobs(): boolean {
  return Boolean(process.env.NETLIFY_BLOBS_CONTEXT);
}

/**
 * Reads JSON content from Netlify Blobs when `NETLIFY_BLOBS_CONTEXT` is active
 * (with a strict timeout so it never hangs), falling back to the bundled local JSON file.
 */
export async function readJsonContent<T>(
  key: string,
  filePath: string,
  fallback: T
): Promise<T> {
  if (hasNetlifyBlobs()) {
    try {
      const store = getStore(STORE_NAME);
      const blobData = await withTimeout(
        store.get(key, { type: "json" }),
        2500,
        `Blob read (${key})`
      );
      if (blobData !== null && blobData !== undefined) {
        return blobData as T;
      }
    } catch (err) {
      console.warn(`Blob read fallback to local JSON (${key}):`, err);
    }
  }

  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
    }
  } catch (err) {
    console.error(`Error reading local JSON (${key}):`, err);
  }

  return fallback;
}

/**
 * Writes JSON content to Netlify Blobs when `NETLIFY_BLOBS_CONTEXT` is active,
 * or to the local JSON file during local development.
 */
export async function writeJsonContent<T>(
  key: string,
  filePath: string,
  data: T
): Promise<void> {
  if (hasNetlifyBlobs()) {
    const store = getStore(STORE_NAME);
    await withTimeout(store.setJSON(key, data), 4000, `Blob write (${key})`);
    return;
  }

  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      const readOnlyErr = new Error(
        "Cannot save changes in a read-only hosting environment. Please update locally and redeploy."
      ) as NodeJS.ErrnoException;
      readOnlyErr.code = code;
      throw readOnlyErr;
    }
    throw err;
  }
}

/**
 * Saves an uploaded binary file to Netlify Blobs when `NETLIFY_BLOBS_CONTEXT` is
 * active, or to `public/assets/uploads/<filename>` locally.
 */
export async function saveUploadedFile(
  filename: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  if (hasNetlifyBlobs()) {
    const store = getStore(UPLOADS_STORE_NAME);
    const arrayBuffer = buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength
    ) as ArrayBuffer;
    await withTimeout(
      store.set(filename, arrayBuffer, {
        metadata: { contentType: contentType || "application/octet-stream" },
      }),
      5000,
      `Blob upload (${filename})`
    );
    return `/api/uploads/${encodeURIComponent(filename)}`;
  }

  const uploadsDir = path.join(process.cwd(), "public", "assets", "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  fs.writeFileSync(path.join(uploadsDir, filename), buffer);
  return `/assets/uploads/${filename}`;
}

/**
 * Reads an uploaded binary file from Netlify Blobs (or local `public/assets/uploads`).
 */
export async function readUploadedFile(
  filename: string
): Promise<{ data: ArrayBuffer; contentType: string } | null> {
  const ext = path.extname(filename).toLowerCase();
  const fallbackType =
    ext === ".png"
      ? "image/png"
      : ext === ".jpg" || ext === ".jpeg"
      ? "image/jpeg"
      : ext === ".webp"
      ? "image/webp"
      : ext === ".svg"
      ? "image/svg+xml"
      : "application/octet-stream";

  if (hasNetlifyBlobs()) {
    try {
      const store = getStore(UPLOADS_STORE_NAME);
      const result = await withTimeout(
        store.getWithMetadata(filename, { type: "arrayBuffer" }),
        3000,
        `Blob read (${filename})`
      );
      if (result && result.data) {
        const metaType =
          typeof result.metadata?.contentType === "string"
            ? result.metadata.contentType
            : fallbackType;
        return { data: result.data, contentType: metaType };
      }
    } catch (err) {
      console.warn(`Blob upload read fallback (${filename}):`, err);
    }
  }

  const localPath = path.join(process.cwd(), "public", "assets", "uploads", filename);
  if (fs.existsSync(localPath)) {
    const buf = fs.readFileSync(localPath);
    const arrayBuffer = buf.buffer.slice(
      buf.byteOffset,
      buf.byteOffset + buf.byteLength
    ) as ArrayBuffer;
    return { data: arrayBuffer, contentType: fallbackType };
  }

  return null;
}

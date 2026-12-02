import fs from "fs";
import path from "path";
import { getStore } from "@netlify/blobs";

const STORE_NAME = "bssfc-content";
const UPLOADS_STORE_NAME = "bssfc-uploads";

/**
 * Reads JSON content from Netlify Blobs when running on Netlify (falling back
 * to the bundled local JSON file if no blob has been written yet), or directly
 * from the local filesystem during local development.
 */
export async function readJsonContent<T>(
  key: string,
  filePath: string,
  fallback: T
): Promise<T> {
  try {
    const store = getStore(STORE_NAME);
    const blobData = await store.get(key, { type: "json" });
    if (blobData !== null && blobData !== undefined) {
      return blobData as T;
    }
  } catch {
    // Expected during local `next dev` / `next start` when Netlify Blobs context is absent.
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
 * Writes JSON content to Netlify Blobs when deployed on Netlify (or when the
 * filesystem is read-only), and writes to the local JSON file in local dev.
 */
export async function writeJsonContent<T>(
  key: string,
  filePath: string,
  data: T
): Promise<void> {
  if (process.env.NETLIFY === "true" || process.env.NETLIFY_BLOBS_CONTEXT) {
    const store = getStore(STORE_NAME);
    await store.setJSON(key, data);
    return;
  }

  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      const store = getStore(STORE_NAME);
      await store.setJSON(key, data);
      return;
    }
    throw err;
  }
}

/**
 * Saves an uploaded binary file to Netlify Blobs when running on Netlify (or
 * read-only hosting), returning `/api/uploads/<filename>`. Locally writes to
 * `public/assets/uploads/<filename>` and returns `/assets/uploads/<filename>`.
 */
export async function saveUploadedFile(
  filename: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  const saveToBlobs = async () => {
    const store = getStore(UPLOADS_STORE_NAME);
    const arrayBuffer = buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength
    ) as ArrayBuffer;
    await store.set(filename, arrayBuffer, {
      metadata: { contentType: contentType || "application/octet-stream" },
    });
    return `/api/uploads/${encodeURIComponent(filename)}`;
  };

  if (process.env.NETLIFY === "true" || process.env.NETLIFY_BLOBS_CONTEXT) {
    return await saveToBlobs();
  }

  try {
    const uploadsDir = path.join(process.cwd(), "public", "assets", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    fs.writeFileSync(path.join(uploadsDir, filename), buffer);
    return `/assets/uploads/${filename}`;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return await saveToBlobs();
    }
    throw err;
  }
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

  try {
    const store = getStore(UPLOADS_STORE_NAME);
    const result = await store.getWithMetadata(filename, { type: "arrayBuffer" });
    if (result && result.data) {
      const metaType =
        typeof result.metadata?.contentType === "string"
          ? result.metadata.contentType
          : fallbackType;
      return { data: result.data, contentType: metaType };
    }
  } catch {
    // Fallback to local filesystem when Netlify Blobs is not configured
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

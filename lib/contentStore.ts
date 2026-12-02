import fs from "fs";
import { getStore } from "@netlify/blobs";

const STORE_NAME = "bssfc-content";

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

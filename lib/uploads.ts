import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const allowedImageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export const MAX_IMAGE_SIZE = 8 * 1024 * 1024;

export const allowedVideoTypes = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

export const MAX_VIDEO_SIZE = 15 * 1024 * 1024;

export function getUploadDirectory() {
  return process.env.UPLOAD_DIR ?? path.join(process.cwd(), "storage", "uploads");
}

async function saveUpload(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const filename = `${Date.now()}-${randomUUID()}.${extension}`;
  const directory = getUploadDirectory();
  await mkdir(directory, { recursive: true });
  const data = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(directory, filename), data, { flag: "wx" });

  return {
    filename,
    originalName: file.name,
    mimeType: file.type,
    size: file.size,
    publicUrl: `/uploads/${filename}`,
  };
}

export async function saveUploadedImage(file: File) {
  if (!allowedImageTypes.has(file.type)) {
    throw new Error("Only JPG, PNG, WebP or AVIF images are supported.");
  }
  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error("Each image must be smaller than 8 MB.");
  }
  return saveUpload(file);
}

export async function saveUploadedVideo(file: File) {
  if (!allowedVideoTypes.has(file.type)) {
    throw new Error("Only MP4, WebM or MOV videos are supported.");
  }
  if (file.size > MAX_VIDEO_SIZE) {
    throw new Error("Each video must be smaller than 15 MB.");
  }
  return saveUpload(file);
}

export function safeUploadFilename(filename: string) {
  return /^[a-zA-Z0-9._-]+$/.test(filename) ? filename : null;
}

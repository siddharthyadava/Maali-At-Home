import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getUploadDirectory, safeUploadFilename } from "@/lib/uploads";

export const runtime = "nodejs";

const contentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
};

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const filename = safeUploadFilename((await params).filename);
  if (!filename) return new NextResponse("Not found", { status: 404 });
  try {
    const data = await readFile(path.join(getUploadDirectory(), filename));
    const extension = filename.split(".").pop()?.toLowerCase() ?? "";
    return new NextResponse(data, { headers: { "Content-Type": contentTypes[extension] ?? "application/octet-stream", "Cache-Control": "public, max-age=86400" } });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}

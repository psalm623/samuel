import type { NextRequest } from "next/server";
import { IMAGE_TYPES, isAuthed, unauthorized, uploadImage } from "../../../lib/admin";

const MAX = 3 * 1024 * 1024; // 3 MB after the browser has resized it

/** Body: { name, type, data } where data is base64. SVG is not accepted (it can carry scripts). */
export async function POST(req: NextRequest) {
  if (!isAuthed(req)) return unauthorized();
  try {
    const { name, type, data } = await req.json();
    const ext = IMAGE_TYPES[type];
    if (!ext) return Response.json({ error: "Only JPG, PNG, WebP or GIF images can be uploaded." }, { status: 400 });
    const buf = Buffer.from(String(data || ""), "base64");
    if (!buf.length) return Response.json({ error: "Empty file." }, { status: 400 });
    if (buf.length > MAX) return Response.json({ error: "Image is too large (max 3 MB)." }, { status: 413 });
    const url = await uploadImage(String(name || "image"), ext, buf);
    return Response.json({ url });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Upload failed" }, { status: 500 });
  }
}

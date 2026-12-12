import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, checkPassword, isAuthed, newSession } from "../../../lib/admin";

export async function GET(req: NextRequest) {
  return Response.json({ authed: isAuthed(req), configured: Boolean(process.env.ADMIN_PASSWORD && process.env.GITHUB_TOKEN) });
}

export async function POST(req: NextRequest) {
  const { password } = await req.json().catch(() => ({ password: "" }));
  if (!checkPassword(String(password || ""))) {
    await new Promise(r => setTimeout(r, 800)); // slow down guessing
    return Response.json({ error: "Wrong password" }, { status: 401 });
  }
  const s = newSession();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, s.value, { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: s.maxAge });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 0 });
  return res;
}

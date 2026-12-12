import type { NextRequest } from "next/server";
import { deletePost, isAuthed, listPostFiles, readPost, toMarkdown, unauthorized, validSlug, writePost } from "../../../lib/admin";

function parse(raw: string) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta: Record<string, string> = {};
  if (m) for (const l of m[1].split("\n")) { const i = l.indexOf(":"); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  return { meta, body: m ? raw.slice(m[0].length).trim() : raw };
}

const fail = (e: unknown) => Response.json({ error: e instanceof Error ? e.message : "Something went wrong" }, { status: 500 });

/** GET            → list of posts (slug, title, date, draft)
 *  GET ?slug=x    → one post for editing */
export async function GET(req: NextRequest) {
  if (!isAuthed(req)) return unauthorized();
  try {
    const slug = req.nextUrl.searchParams.get("slug");
    if (slug) {
      if (!validSlug(slug)) return Response.json({ error: "Bad slug" }, { status: 400 });
      const f = await readPost(slug);
      if (!f) return Response.json({ error: "Not found" }, { status: 404 });
      const { meta, body } = parse(f.raw);
      return Response.json({ slug, sha: f.sha, title: meta.title || "", description: meta.description || "", date: meta.date || "", draft: meta.draft === "true", body });
    }
    const files = await listPostFiles();
    const posts = await Promise.all(files.map(async f => {
      const slug = f.name.replace(/\.md$/, "");
      const p = await readPost(slug);
      const { meta } = parse(p?.raw || "");
      return { slug, title: meta.title || slug, date: meta.date || "", draft: meta.draft === "true" };
    }));
    posts.sort((a, b) => b.date.localeCompare(a.date));
    return Response.json({ posts });
  } catch (e) { return fail(e); }
}

/** Create or update. Body: { slug, sha?, title, description, date, draft, body } */
export async function POST(req: NextRequest) {
  if (!isAuthed(req)) return unauthorized();
  try {
    const p = await req.json();
    if (!validSlug(p.slug)) return Response.json({ error: "The URL slug can only use lowercase letters, numbers and dashes." }, { status: 400 });
    if (!String(p.title || "").trim() || !String(p.body || "").trim()) return Response.json({ error: "Title and post text are required." }, { status: 400 });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date || "")) return Response.json({ error: "Date must be YYYY-MM-DD." }, { status: 400 });
    const raw = toMarkdown({ title: p.title, description: p.description || "", date: p.date, draft: Boolean(p.draft), body: String(p.body) });
    const verb = p.sha ? "Update" : "Add";
    const sha = await writePost(p.slug, raw, p.sha || undefined, `${verb} blog post: ${String(p.title).slice(0, 60)}`);
    return Response.json({ ok: true, sha });
  } catch (e) { return fail(e); }
}

/** Body: { slug, sha } */
export async function DELETE(req: NextRequest) {
  if (!isAuthed(req)) return unauthorized();
  try {
    const { slug, sha } = await req.json();
    if (!validSlug(slug) || !sha) return Response.json({ error: "Bad request" }, { status: 400 });
    await deletePost(slug, sha);
    return Response.json({ ok: true });
  } catch (e) { return fail(e); }
}

import crypto from "node:crypto";
import type { NextRequest } from "next/server";

/*
 * Admin auth + GitHub storage for blog posts.
 * Needs these Vercel environment variables:
 *   ADMIN_PASSWORD  – the password for /admin
 *   GITHUB_TOKEN    – fine-grained token with "Contents: read & write" on the repo only
 *   GITHUB_REPO     – optional, defaults to psalm623/samuel
 */
export const COOKIE = "admin_session";
const DAY = 24 * 60 * 60 * 1000;
const REPO = () => process.env.GITHUB_REPO || "psalm623/samuel";
const BRANCH = "main";

function key() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) throw new Error("ADMIN_PASSWORD is not set");
  return crypto.createHash("sha256").update("admin-session:" + pw).digest();
}
const sign = (v: string) => crypto.createHmac("sha256", key()).update(v).digest("base64url");

export function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(pw).digest();
  return crypto.timingSafeEqual(a, b);
}

export function newSession() {
  const exp = String(Date.now() + 7 * DAY);
  return { value: `${exp}.${sign(exp)}`, maxAge: 7 * 24 * 60 * 60 };
}

export function isAuthed(req: NextRequest) {
  try {
    const v = req.cookies.get(COOKIE)?.value;
    if (!v) return false;
    const [exp, sig] = v.split(".");
    if (!exp || !sig || Number(exp) < Date.now()) return false;
    const good = Buffer.from(sign(exp));
    const got = Buffer.from(sig);
    return good.length === got.length && crypto.timingSafeEqual(good, got);
  } catch {
    return false;
  }
}

export const unauthorized = () => Response.json({ error: "Not signed in" }, { status: 401 });

/** Only allow simple slugs, so a request can never touch files outside content/blog. */
export const validSlug = (s: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 80;

async function gh(path: string, init: RequestInit = {}) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");
  const res = await fetch(`https://api.github.com/repos/${REPO()}/${path}`, {
    ...init,
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(init.headers || {}) },
  });
  return res;
}

export async function listPostFiles() {
  const res = await gh(`contents/content/blog?ref=${BRANCH}`);
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const files = (await res.json()) as { name: string; sha: string }[];
  return files.filter(f => f.name.endsWith(".md"));
}

export async function readPost(slug: string) {
  const res = await gh(`contents/content/blog/${slug}.md?ref=${BRANCH}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const f = (await res.json()) as { content: string; sha: string };
  return { raw: Buffer.from(f.content, "base64").toString("utf8"), sha: f.sha };
}

export async function writePost(slug: string, raw: string, sha: string | undefined, message: string) {
  const res = await gh(`contents/content/blog/${slug}.md`, {
    method: "PUT",
    body: JSON.stringify({ message, content: Buffer.from(raw, "utf8").toString("base64"), branch: BRANCH, ...(sha ? { sha } : {}) }),
  });
  if (!res.ok) throw new Error(res.status === 409 || res.status === 422 ? "The post changed since you opened it, or already exists. Reload and try again." : `GitHub ${res.status}`);
  const j = await res.json();
  return j.content.sha as string;
}

export async function deletePost(slug: string, sha: string) {
  const res = await gh(`contents/content/blog/${slug}.md`, {
    method: "DELETE",
    body: JSON.stringify({ message: `Delete blog post: ${slug}`, sha, branch: BRANCH }),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
}

/** Front matter values are written on one line; strip newlines so they can't break the format. */
const one = (s: string) => String(s ?? "").replace(/[\r\n]+/g, " ").trim();

export function toMarkdown(p: { title: string; description: string; date: string; draft: boolean; body: string }) {
  return `---\ntitle: ${one(p.title)}\ndescription: ${one(p.description)}\ndate: ${one(p.date)}\n${p.draft ? "draft: true\n" : ""}---\n\n${p.body.trim()}\n`;
}

export const IMAGE_DIR = "public/blog/images";
export const IMAGE_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };

/** Saves an uploaded image to the repo; returns its public path on the site. */
export async function uploadImage(baseName: string, ext: string, data: Buffer) {
  const safe = baseName.toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "image";
  const name = `${new Date().toISOString().slice(0, 10)}-${safe}-${crypto.randomBytes(3).toString("hex")}.${ext}`;
  const res = await gh(`contents/${IMAGE_DIR}/${name}`, {
    method: "PUT",
    body: JSON.stringify({ message: `Upload blog image: ${name}`, content: data.toString("base64"), branch: BRANCH }),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return `/blog/images/${name}`;
}

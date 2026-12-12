import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const root = path.join(process.cwd(), "content");

/** Splits optional `---` front matter (simple `key: value` lines) from a markdown body. */
function parse(raw: string) {
  const meta: Record<string, string> = {};
  let body = raw;
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (m) {
    body = raw.slice(m[0].length);
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    }
  }
  return { meta, body };
}

export function listSlugs(dir: "work" | "blog") {
  return fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(".md")).map(f => f.replace(/\.md$/, ""));
}

export function getDoc(dir: "work" | "blog", slug: string) {
  const { meta, body } = parse(fs.readFileSync(path.join(root, dir, slug + ".md"), "utf8"));
  const words = body.split(/\s+/).length;
  return { slug, meta, html: marked.parse(body, { async: false }) as string, minutes: Math.max(1, Math.round(words / 220)) };
}

export function listPosts() {
  return listSlugs("blog")
    .map(s => getDoc("blog", s))
    .filter(p => p.meta.draft !== "true")
    .sort((a, b) => (b.meta.date || "").localeCompare(a.meta.date || ""));
}

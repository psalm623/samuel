"use client";
import { useEffect, useRef, useState } from "react";
import { marked } from "marked";
import ThemeToggle from "../ThemeToggle";

type Item = { slug: string; title: string; date: string; draft: boolean };
type Post = { slug: string; sha?: string; title: string; description: string; date: string; draft: boolean; body: string };

const today = () => new Date().toISOString().slice(0, 10);
const blank = (): Post => ({ slug: "", title: "", description: "", date: today(), draft: false, body: "" });
const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 80);

/** Shrinks photos to max 1600px wide (keeps GIFs as-is so animations survive) and returns base64. */
async function prepareImage(file: File): Promise<{ type: string; data: string }> {
  const toB64 = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = no; r.readAsDataURL(b); });
  if (file.type === "image/gif") return { type: file.type, data: await toB64(file) };
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bmp.width);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const type = file.type === "image/png" ? "image/png" : "image/jpeg";
  let blob = await new Promise<Blob>(r => c.toBlob(b => r(b!), type, 0.85));
  if (type === "image/png" && blob.size > 1.5 * 1024 * 1024) blob = await new Promise<Blob>(r => c.toBlob(b => r(b!), "image/jpeg", 0.85));
  return { type: blob.type, data: await toB64(blob) };
}

/** New uploads take ~1 min to deploy, so the preview loads them straight from GitHub meanwhile. */
const RAW = "https://raw.githubusercontent.com/psalm623/samuel/main/public";
const previewHtml = (md: string) => (marked.parse(md || "*Nothing to preview yet.*", { async: false }) as string).replace(/src="\/blog\/images\//g, `src="${RAW}/blog/images/`);

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json" } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || `Error ${res.status}`), { status: res.status });
  return data;
}

export default function Admin() {
  const [state, setState] = useState<"loading" | "login" | "setup" | "ready">("loading");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [posts, setPosts] = useState<Item[]>([]);
  const [post, setPost] = useState<Post | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");
  const ta = useRef<HTMLTextAreaElement>(null);
  const fileIn = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    api("/api/admin/login").then(d => {
      if (!d.configured) setState("setup");
      else if (d.authed) { setState("ready"); load(); }
      else setState("login");
    }).catch(() => setState("login"));
  }, []);

  async function load() {
    try { setPosts((await api("/api/admin/posts")).posts); }
    catch (e) { if ((e as { status?: number }).status === 401) setState("login"); else setErr((e as Error).message); }
  }

  async function login(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy("login");
    try { await api("/api/admin/login", { method: "POST", body: JSON.stringify({ password: pw }) }); setPw(""); setState("ready"); load(); }
    catch (e) { setErr((e as Error).message); }
    setBusy("");
  }
  async function logout() { await api("/api/admin/login", { method: "DELETE" }); setPost(null); setState("login"); }

  async function open(slug: string) {
    setErr(""); setMsg(""); setBusy("open");
    try { setPost(await api(`/api/admin/posts?slug=${slug}`)); setSlugTouched(true); setTab("write"); }
    catch (e) { setErr((e as Error).message); }
    setBusy("");
  }
  function startNew() { setPost(blank()); setSlugTouched(false); setTab("write"); setErr(""); setMsg(""); }

  const set = <K extends keyof Post>(k: K, v: Post[K]) => setPost(p => {
    if (!p) return p;
    const n = { ...p, [k]: v };
    if (k === "title" && !p.sha && !slugTouched) n.slug = slugify(String(v));
    return n;
  });

  async function save() {
    if (!post) return;
    setErr(""); setMsg(""); setBusy("save");
    try {
      const { sha } = await api("/api/admin/posts", { method: "POST", body: JSON.stringify(post) });
      setPost({ ...post, sha });
      setMsg(post.draft ? "Saved as a draft. It's hidden from the blog." : "Published! It will be live in about a minute.");
      load();
    } catch (e) { setErr((e as Error).message); }
    setBusy("");
  }
  async function remove() {
    if (!post?.sha || !confirm(`Delete "${post.title}"? This removes it from the site.`)) return;
    setBusy("delete");
    try { await api("/api/admin/posts", { method: "DELETE", body: JSON.stringify({ slug: post.slug, sha: post.sha }) }); setPost(null); setMsg("Post deleted."); load(); }
    catch (e) { setErr((e as Error).message); }
    setBusy("");
  }

  /** Wraps the selected text in the editor, e.g. **bold** */
  function wrap(before: string, after = "", placeholder = "text") {
    const el = ta.current; if (!el || !post) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = post.body.slice(s, e) || placeholder;
    const body = post.body.slice(0, s) + before + sel + after + post.body.slice(e);
    set("body", body);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + sel.length); });
  }

  /** Uploads images and inserts them into the post at the cursor. */
  async function uploadFiles(files: FileList | File[]) {
    const imgs = Array.from(files).filter(f => /^image\/(jpeg|png|webp|gif)$/.test(f.type));
    if (!imgs.length) { setErr("Only JPG, PNG, WebP or GIF images can be uploaded."); return; }
    setErr("");
    for (const file of imgs) {
      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "image";
      const marker = `![Uploading ${alt}…]()`;
      const el = ta.current;
      const pos = el ? el.selectionStart : (post?.body.length ?? 0);
      setPost(p => p && { ...p, body: p.body.slice(0, pos) + `\n${marker}\n` + p.body.slice(pos) });
      setUploading(n => n + 1);
      try {
        const img = await prepareImage(file);
        const { url } = await api("/api/admin/upload", { method: "POST", body: JSON.stringify({ name: file.name, ...img }) });
        setPost(p => p && { ...p, body: p.body.replace(marker, `![${alt}](${url})`) });
      } catch (e) {
        setPost(p => p && { ...p, body: p.body.replace(`\n${marker}\n`, "") });
        setErr(`Couldn't upload ${file.name}: ${(e as Error).message}`);
      }
      setUploading(n => n - 1);
    }
  }

  if (state === "loading") return <div className="admin-center"><p>Loading…</p></div>;

  if (state === "setup") return (
    <div className="admin-center"><div className="admin-card">
      <h1>Admin isn&apos;t set up yet</h1>
      <p>Add <code>ADMIN_PASSWORD</code> and <code>GITHUB_TOKEN</code> in your Vercel project&apos;s environment variables, then redeploy.</p>
    </div></div>
  );

  if (state === "login") return (
    <div className="admin-center">
      <form className="admin-card" onSubmit={login}>
        <a href="/" className="logo">Samuel<span>.</span></a>
        <h1>Admin sign in</h1>
        <label>Password<input type="password" autoFocus value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" /></label>
        {err && <p className="note err">{err}</p>}
        <button className="btn primary" disabled={busy === "login" || !pw}>{busy === "login" ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );

  return (
    <div className="admin">
      <header className="admin-bar">
        <a href="/" className="logo">Samuel<span>.</span></a>
        <span className="admin-tag">Blog admin</span>
        <div className="admin-bar-r">
          <a href="/blog" target="_blank" rel="noreferrer">View blog ↗</a>
          <ThemeToggle />
          <button className="btn ghost sm" onClick={logout}>Sign out</button>
        </div>
      </header>

      <div className="admin-body">
        <aside className="admin-list">
          <button className="btn primary" onClick={startNew}>+ New post</button>
          <ul>
            {posts.map(p => (
              <li key={p.slug}>
                <button className={post?.slug === p.slug && post.sha ? "on" : ""} onClick={() => open(p.slug)}>
                  <b>{p.title}</b>
                  <small>{p.date}{p.draft && <em> · Draft</em>}</small>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className="admin-main">
          {err && <p className="note err">{err}</p>}
          {msg && <p className="note ok">{msg}</p>}
          {!post ? (
            <div className="admin-empty"><h2>Write something new</h2><p>Pick a post on the left to edit it, or start a new one.</p><button className="btn primary" onClick={startNew}>+ New post</button></div>
          ) : (
            <div className="editor">
              <input className="ed-title" placeholder="Post title" value={post.title} onChange={e => set("title", e.target.value)} />
              <textarea className="ed-desc" rows={2} placeholder="Short description, shown on the blog list and in Google results" value={post.description} onChange={e => set("description", e.target.value)} />
              <div className="ed-meta">
                <label>URL<span className="slug">/blog/<input value={post.slug} disabled={!!post.sha} onChange={e => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} /></span></label>
                <label>Date<input type="date" value={post.date} onChange={e => set("date", e.target.value)} /></label>
                <label className="chk"><input type="checkbox" checked={post.draft} onChange={e => set("draft", e.target.checked)} /> Save as draft (hidden)</label>
              </div>

              <div className="ed-tabs">
                <button className={tab === "write" ? "on" : ""} onClick={() => setTab("write")}>Write</button>
                <button className={tab === "preview" ? "on" : ""} onClick={() => setTab("preview")}>Preview</button>
                {tab === "write" && (
                  <span className="ed-tools">
                    <button title="Heading" onClick={() => wrap("\n## ", "", "Heading")}>H</button>
                    <button title="Bold" onClick={() => wrap("**", "**")}><b>B</b></button>
                    <button title="Italic" onClick={() => wrap("*", "*")}><i>I</i></button>
                    <button title="Link" onClick={() => wrap("[", "](https://)", "link text")}>🔗</button>
                    <button title="Bullet list" onClick={() => wrap("\n- ", "", "item")}>•</button>
                    <button title="Quote" onClick={() => wrap("\n> ", "", "quote")}>❝</button>
                    <button title="Upload image" className="up" onClick={() => fileIn.current?.click()}>📷 Upload</button>
                    <input ref={fileIn} type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={e => { if (e.target.files) uploadFiles(e.target.files); e.target.value = ""; }} />
                  </span>
                )}
              </div>
              {tab === "write" ? (
                <textarea ref={ta} className={`ed-body${dragOver ? " drag" : ""}`}
                  onDragOver={e => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setDragOver(true); } }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={e => { if (e.dataTransfer.files.length) { e.preventDefault(); setDragOver(false); uploadFiles(e.dataTransfer.files); } }}
                  onPaste={e => { const f = Array.from(e.clipboardData.files); if (f.length) { e.preventDefault(); uploadFiles(f); } }} placeholder={"Write your post here.\n\nUse ## for headings, **bold**, *italic*, - for lists.\nDrag, paste or upload images straight into the text."} value={post.body} onChange={e => set("body", e.target.value)} />
              ) : (
                <div className="ed-preview prose"><h1>{post.title}</h1><div dangerouslySetInnerHTML={{ __html: previewHtml(post.body) }} /></div>
              )}

              <div className="ed-actions">
                {uploading > 0 && <span className="uploading">Uploading {uploading} image{uploading > 1 ? "s" : ""}…</span>}
                <button className="btn primary" onClick={save} disabled={!!busy || uploading > 0}>{busy === "save" ? "Saving…" : post.draft ? "Save draft" : post.sha ? "Update post" : "Publish"}</button>
                {post.sha && !post.draft && <a className="btn ghost" href={`/blog/${post.slug}`} target="_blank" rel="noreferrer">View post ↗</a>}
                {post.sha && <button className="btn ghost danger" onClick={remove} disabled={!!busy}>Delete</button>}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

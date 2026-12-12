import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../Chrome";
import { listPosts } from "../lib/content";

export const metadata: Metadata = {
  title: "Blog · Samuel Oluokun",
  description: "Notes on product design, UX and building software for schools and organisations in Nigeria.",
  alternates: { canonical: "/blog" },
};

const fmt = (d?: string) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");

export default function Blog() {
  const posts = listPosts();
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <p className="eyebrow">Blog</p>
        <h1 className="big">Notes on designing and building software</h1>
        <p className="lead" style={{ marginTop: 0 }}>Lessons from real projects: UX, product decisions, and shipping software that people rely on.</p>
        <div className="posts">
          {posts.length === 0 && <p className="lead">First posts coming soon.</p>}
          {posts.map(p => (
            <a key={p.slug} href={`/blog/${p.slug}`} className="post card">
              <small>{fmt(p.meta.date)} · {p.minutes} min read</small>
              <h2>{p.meta.title}</h2>
              <p>{p.meta.description}</p>
              <span className="more">Read article →</span>
            </a>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../../Chrome";
import { getDoc, listSlugs } from "../../lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  // Drafts are built too, as unlisted preview pages (not in the blog list, sitemap or search).
  return listSlugs("blog").map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getDoc("blog", slug);
  return {
    title: `${meta.title} · Samuel Oluokun`,
    description: meta.description,
    alternates: { canonical: `/blog/${slug}` },
    ...(meta.draft === "true" ? { robots: { index: false, follow: false } } : {}),
    openGraph: { type: "article", title: meta.title, description: meta.description, publishedTime: meta.date },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc("blog", slug);
  const date = doc.meta.date ? new Date(doc.meta.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  return (
    <>
      <SiteHeader />
      <main className="article-wrap">
        <a href="/blog" className="back">← All posts</a>
        {doc.meta.draft === "true" && <p className="draft-note">Draft preview: not listed on the blog yet.</p>}
        <p className="eyebrow">{date} · {doc.minutes} min read</p>
        <h1 className="post-title">{doc.meta.title}</h1>
        <article className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <aside className="cta-box">
          <h3>Working on something similar?</h3>
          <p>I help teams design and build web and mobile products. Let&apos;s talk about yours.</p>
          <div className="actions"><a href="/#contact" className="btn primary">Get in touch</a></div>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}

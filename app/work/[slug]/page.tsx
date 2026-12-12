import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "../../Chrome";
import { getDoc, listSlugs } from "../../lib/content";
import { work, contact } from "../../data";

export const dynamicParams = false;
export function generateStaticParams() {
  return listSlugs("work").map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find(x => x.slug === slug);
  return { title: `${w?.name ?? slug} — case study · Samuel Oluokun`, description: w?.text, alternates: { canonical: `/work/${slug}` } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = work.find(x => x.slug === slug);
  if (!w) notFound();
  const doc = getDoc("work", slug);
  const i = work.filter(x => x.slug).findIndex(x => x.slug === slug);
  const studies = work.filter(x => x.slug);
  const next = studies[(i + 1) % studies.length];
  return (
    <>
      <SiteHeader />
      <main className="article-wrap">
        <a href="/#work" className="back">← All work</a>
        <p className="eyebrow">{w.kind}</p>
        <div className="tags">{w.stats.map(s => <span key={s}>{s}</span>)}{doc.minutes > 1 && <span>{doc.minutes} min read</span>}</div>
        <article className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <aside className="cta-box">
          <h3>Need something like {w.name}?</h3>
          <p>I design and build products like this for schools, startups and organisations.</p>
          <div className="actions">
            <a href="/#contact" className="btn primary">Start a project</a>
            {contact.booking && <a href={contact.booking} target="_blank" rel="noreferrer" className="btn ghost">Book a free call</a>}
          </div>
        </aside>
        {next && next.slug !== slug && <a href={`/work/${next.slug}`} className="next">Next case study <b>{next.name} →</b></a>}
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../Chrome";
import { contact, work } from "../data";

export const metadata: Metadata = {
  title: "CV · Samuel Oluokun",
  description: "CV of Samuel Oluokun, product designer, UI/UX designer and frontend & mobile developer.",
  alternates: { canonical: "/cv" },
};

const experience = [
  { when: "Current · 5 years", role: "Software Developer / System Developer", org: "Bowen University", text: "Develop and support university operational software; handle Bursary Department software requests; support the Student Support Hub (SSHub); contribute to Directorate of Digital Services assignments; team member on the biometric attendance system implementation; Moodle customisation." },
  { when: "5 years", role: "Computer and Data Processing Teacher", org: "Nigerian Navy Secondary School", text: "Taught computing and data processing, and prepared students for competitions and external examinations." },
];
const education = [
  { when: "Expected 2027", what: "Master of Information Technology", where: "Miva Open University, Nigeria" },
  { when: "2025", what: "ICTP ICTS 2025: software development methods for high-performance, reliable web services for academic portals", where: "Italy" },
  { when: "2014", what: "B.Tech, Computer Science", where: "Second Class Lower" },
];
const skills = [
  ["Product & UX", "Problem framing, user flows, information architecture, task-oriented design, usability"],
  ["Interface design", "Wireframing, high-fidelity UI, responsive layouts, visual hierarchy, design systems"],
  ["Prototyping", "Figma, FigJam, interactive prototypes, design reviews, developer handoff"],
  ["Development", "React, Next.js, JavaScript, TypeScript, PHP, Laravel, Express, REST APIs"],
  ["Mobile", "React Native, Expo, offline-first sync, push notifications, Supabase, LiveKit"],
  ["Data & tools", "SQL, PostgreSQL, MySQL, Git, Docker"],
];

export default function CV() {
  return (
    <>
      <SiteHeader />
      <main className="article-wrap cv">
        <div className="cv-head">
          <div>
            <h1 className="post-title">Samuel Oluokun</h1>
            <p className="cv-role">Product Designer · UI/UX Designer · Frontend &amp; Mobile Developer</p>
            <p className="cv-contact">
              <a href={`mailto:${contact.email}`}>{contact.email}</a> · <a href={`tel:${contact.tel}`}>{contact.phone}</a> · Ibadan, Nigeria · <a href={contact.linkedin}>LinkedIn</a> · samuel-oluokun-site.vercel.app
            </p>
          </div>
          <a href="/Samuel-Oluokun-CV.pdf" download className="btn primary no-print">Download PDF</a>
        </div>

        <section><h2>Profile</h2>
          <p>Software developer at Bowen University who also designs the interfaces and workflows of the systems he builds, with five years of teaching computing before that. Designs and builds products used by thousands of people, with a focus on clear workflows, accessible interfaces and systems that prevent mistakes. Open to international remote roles and freelance projects.</p>
        </section>

        <section><h2>Experience</h2>
          {experience.map(e => (
            <div key={e.role} className="cv-item"><small>{e.when}</small><h3>{e.role} · {e.org}</h3><p>{e.text}</p></div>
          ))}
        </section>

        <section><h2>Selected projects</h2>
          {work.map(w => (
            <div key={w.name} className="cv-item"><h3>{w.name} <small>· {w.kind}</small></h3><p>{w.text} {w.stats.join(" · ")}.</p></div>
          ))}
        </section>

        <section><h2>Skills</h2>
          <dl className="cv-skills">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section><h2>Education &amp; training</h2>
          {education.map(e => (
            <div key={e.what} className="cv-item"><small>{e.when}</small><h3>{e.what}</h3><p>{e.where}</p></div>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

import ContactForm from "./ContactForm";
import ThemeToggle from "./ThemeToggle";
import Reveal from "./Reveal";
import MobileMenu from "./MobileMenu";
import { contact, services, work } from "./data";

const IMG = "https://psalm623.github.io/images/";

export default function Home() {
  return (
    <>
      <Reveal />
      <div className="bg" aria-hidden><i /><i /><i /></div>
      <header className="nav">
        <a href="#top" className="logo">Samuel<span>.</span></a>
        <nav>
          <a href="#about">About</a><a href="#services">Services</a><a href="#work">Work</a><a href="#process">Process</a>
          <ThemeToggle />
          <a href="#contact" className="btn primary sm">Hire me</a>
          <MobileMenu />
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div>
            <p className="pill"><i /> Available for new projects</p>
            <h1>I design digital products, <em className="grad">and I build them.</em></h1>
            <p className="lead">I&apos;m Samuel Oluokun, a product designer and full-stack developer in Ibadan, Nigeria. I help businesses, schools and startups turn ideas into web and mobile apps people find easy to use.</p>
            <div className="actions">
              <a href="#contact" className="btn primary">Start a project</a>
              <a href="#work" className="btn ghost">See my work</a>
            </div>
            <ul className="stats">
              <li><b>10+</b><span>years in tech &amp; teaching</span></li>
              <li><b>10k+</b><span>people using my systems</span></li>
              <li><b>₦83M+</b><span>processed through apps I built</span></li>
            </ul>
          </div>
          <div className="portrait">
            <div className="frame"><img src="/samuel.jpg" alt="Portrait of Samuel Oluokun" /></div>
            <div className="badge b1">🎨 Product Design</div>
            <div className="badge b2">⚡ React · Next.js · React Native</div>
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div>{[...Array(2)].flatMap((_, k) => ["UI/UX Design", "Figma", "React", "Next.js", "TypeScript", "React Native", "Expo", "Laravel", "PostgreSQL", "Supabase", "Design Systems", "Accessibility"].map(t => <span key={k + t}>{t} <b>✦</b></span>))}</div>
        </div>

        <section id="about" className="wrap split">
          <h2 className="eyebrow">About</h2>
          <div className="reveal">
            <h3 className="big">Design-minded. Technically grounded.</h3>
            <p>For the past five years I&apos;ve been a software developer at Bowen University, designing and building the systems students and staff rely on every day: transcripts, voting, onboarding, attendance and more. Before that I spent five years teaching computing, which taught me to explain complex things simply.</p>
            <p>That mix is what you get when you work with me: one person who understands your users, designs the experience, <em>and</em> writes the code, so nothing gets lost between design and development.</p>
            <ul className="values">
              <li>Clarity over clutter</li><li>Prevent errors, don&apos;t just warn</li><li>Accessibility as a baseline</li><li>Evidence over assumption</li>
            </ul>
          </div>
        </section>

        <section id="services" className="band">
          <div className="wrap">
            <h2 className="eyebrow">Services</h2>
            <h3 className="big">What I can do for you</h3>
            <div className="grid">
              {services.map(s => (
                <article key={s.n} className="card reveal">
                  <span className="num">{s.n}</span>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                  <div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="wrap">
          <h2 className="eyebrow">Selected work</h2>
          <h3 className="big">Products used by thousands</h3>
          <div className="work">
            {work.map(w => (
              <a key={w.name} href={w.link} target="_blank" rel="noreferrer" className="project reveal">
                <div className="thumb"><img src={IMG + w.img} alt={w.name} loading="lazy" /></div>
                <small>{w.kind}</small>
                <h4>{w.name} <span>↗</span></h4>
                <p>{w.text}</p>
                <div className="tags">{w.stats.map(s => <span key={s}>{s}</span>)}</div>
              </a>
            ))}
          </div>
        </section>

        <section id="process" className="band dark">
          <div className="wrap">
            <h2 className="eyebrow">How we&apos;ll work</h2>
            <h3 className="big">A simple, transparent process</h3>
            <ol className="steps reveal">
              <li><b>Discover</b><p>A free call to understand your goals, users and budget.</p></li>
              <li><b>Plan &amp; design</b><p>User flows and designs you can review and click through.</p></li>
              <li><b>Build</b><p>Development in clear milestones, with regular demos.</p></li>
              <li><b>Launch &amp; support</b><p>Deployment, handover and ongoing support when you need it.</p></li>
            </ol>
          </div>
        </section>

        <section id="contact" className="wrap split">
          <div className="reveal">
            <h2 className="eyebrow">Contact</h2>
            <h3 className="big">Let&apos;s build something people love to use.</h3>
            <p>Tell me about your project and I&apos;ll reply within 24 hours. Open to freelance projects, contracts and remote roles worldwide.</p>
            <ul className="contact">
              <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><span>Phone / WhatsApp</span><a href={`tel:${contact.tel}`}>{contact.phone}</a></li>
              <li><span>LinkedIn</span><a href={contact.linkedin} target="_blank" rel="noreferrer">Samuel Oluokun</a></li>
              <li><span>Location</span>Ibadan, Nigeria · Remote worldwide</li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} Samuel Oluokun</span>
        <a href={contact.portfolio}>Full portfolio ↗</a>
      </footer>
    </>
  );
}

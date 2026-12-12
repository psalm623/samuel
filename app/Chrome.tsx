import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";
import { contact } from "./data";

export function SiteHeader() {
  return (
    <>
      <div className="bg" aria-hidden><i /><i /><i /></div>
      <header className="nav">
        <a href="/" className="logo">Samuel<span>.</span></a>
        <nav>
          <a href="/#about">About</a><a href="/#services">Services</a><a href="/#work">Work</a><a href="/blog">Blog</a>
          <ThemeToggle />
          <a href="/#contact" className="btn primary sm">Hire me</a>
          <MobileMenu />
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap foot">
        <span>© {new Date().getFullYear()} Samuel Oluokun</span>
        <span className="foot-links"><a href="/blog">Blog</a><a href="/cv">CV</a><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></span>
      </footer>
  );
}

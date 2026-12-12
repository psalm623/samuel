"use client";
import { useEffect, useState } from "react";

const links = [["About", "/#about"], ["Services", "/#services"], ["Work", "/#work"], ["Blog", "/blog"], ["CV", "/cv"], ["Contact", "/#contact"]];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <>
      <button className={`burger${open ? " x" : ""}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        <i /><i />
      </button>
      <div className={`sheet${open ? " open" : ""}`} aria-hidden={!open}>
        {links.map(([l, h], i) => (
          <a key={h} href={h} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }} tabIndex={open ? 0 : -1}>
            <small>0{i + 1}</small>{l}
          </a>
        ))}
        <p>psalm623@gmail.com · +234 703 914 4288</p>
      </div>
    </>
  );
}

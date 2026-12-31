import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Magnetic from "./Magnetic.jsx";

const links = [
  { number: "04", label: "WORK", href: "#work" },
  { number: "05", label: "AI LAB", href: "#lab" },
  { number: "06", label: "PROCESS", href: "#process" },
  { number: "08", label: "ABOUT", href: "#about" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="SUBBURAM, home" onClick={closeMenu}>
        <span className="wordmark-symbol">S<span>.</span></span>
        <span className="wordmark-copy">VISUAL<br />LAB</span>
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav
        className={`primary-nav${open ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {links.map((link, index) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            <span className="nav-number">{link.number}</span> {link.label}
          </a>
        ))}
        <Magnetic
          className="nav-contact"
          href="#contact"
          onClick={closeMenu}
          strength={0.08}
        >
          LET’S TALK <ArrowUpRight size={14} />
        </Magnetic>
      </nav>
    </header>
  );
}

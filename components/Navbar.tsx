"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-4 bg-[#080808]/90 backdrop-blur-xl border-b border-[#1a1a1a]"
          : "py-7"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-mono text-sm text-accent tracking-widest uppercase hover:opacity-70 transition-opacity"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00ff88" }}
        >
          AC<span style={{ color: "#555" }}>_</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm text-[#888] hover:text-white transition-colors duration-200"
              >
                <span
                  className="mr-1.5 text-[10px]"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00ff88" }}
                >
                  0{i + 1}.
                </span>
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#00ff88] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-xs font-mono border border-[#00ff88]/40 text-[#00ff88] rounded-sm hover:bg-[#00ff88]/8 hover:border-[#00ff88] transition-all duration-200"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Hire Me
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-[#e8e8e8] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-[#e8e8e8] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-[#e8e8e8] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-64" : "max-h-0"}`}
      >
        <div className="max-w-6xl mx-auto px-6 pb-6 pt-4 flex flex-col gap-5 border-t border-[#1a1a1a] mt-4">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#888] hover:text-white transition-colors text-sm"
            >
              <span
                className="mr-2 text-[10px]"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00ff88" }}
              >
                0{i + 1}.
              </span>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

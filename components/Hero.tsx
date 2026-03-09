"use client";
import { useEffect, useState } from "react";

const roles = [
  "Frontend Developer",
  "React Specialist",
  "UI Engineer",
  "Next.js Expert",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];
    if (typing) {
      if (charIndex < current.length) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (charIndex > 0) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, 30);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [charIndex, typing, roleIndex]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 grid-bg overflow-hidden">
      {/* Ambient glow blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,136,0.055) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,136,0.03) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-6xl mx-auto w-full pt-28">
        {/* Status badge */}
        <div className="flex items-center gap-3 mb-10 animate-fade-in" style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}>
          <span className="pulse-ring w-2 h-2 rounded-full bg-[#00ff88] inline-block" />
          <span
            className="text-xs text-[#555] tracking-widest uppercase"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Available for work
          </span>
        </div>

        {/* Main headline */}
        <div
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}
        >
          <p
            className="section-num mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Hello, World —
          </p>
          <h1
            className="text-6xl md:text-8xl lg:text-[100px] font-bold leading-none tracking-tight"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            <span className="block text-white">I'm Dilmurod</span>
            <span className="block shimmer-text">Qodirov.</span>
          </h1>
        </div>

        {/* Typewriter */}
        <div
          className="mb-8 animate-fade-in"
          style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
        >
          <p
            className="text-xl md:text-2xl text-[#555]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            &gt;{" "}
            <span style={{ color: "#00ff88" }}>{displayed}</span>
            <span className="animate-blink text-[#00ff88]">|</span>
          </p>
        </div>

        {/* Description */}
        <p
          className="max-w-xl text-[#666] text-lg leading-relaxed mb-12 animate-fade-in"
          style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}
        >
          I craft high-performance, pixel-perfect web interfaces. Passionate
          about modern React ecosystems and creating experiences that users
          actually love.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 mb-20 animate-fade-in"
          style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#00ff88] text-[#080808] text-sm font-semibold rounded-sm hover:bg-[#00cc6a] transition-all duration-200 hover:gap-4"
            style={{ fontFamily: "'General Sans', sans-serif" }}
          >
            View My Work
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#1a1a1a] text-[#888] text-sm hover:border-[#333] hover:text-white transition-all duration-200"
            style={{ fontFamily: "'General Sans', sans-serif" }}
          >
            Get In Touch
          </a>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-0 max-w-sm border border-[#1a1a1a] animate-fade-in"
          style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards" }}
        >
          {[
            { num: "4+", label: "Years Exp." },
            { num: "30+", label: "Projects" },
            { num: "15+", label: "Clients" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`py-5 px-4 text-center ${i < 2 ? "border-r border-[#1a1a1a]" : ""}`}
            >
              <div
                className="text-2xl font-bold text-white mb-0.5"
                style={{ fontFamily: "'Clash Display', sans-serif", color: "#00ff88" }}
              >
                {s.num}
              </div>
              <div className="text-[11px] text-[#555] tracking-wider uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-[#333] tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#333] to-transparent" />
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
     <section id="about" className="py-32 px-6" ref={ref}>
        <div className="max-w-6xl mx-auto">
           {/* Section header */}
           <div className="reveal mb-16">
              <p
                 className="section-num mb-3"
                 style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                 01. About
              </p>
              <h2
                 className="text-4xl md:text-5xl font-bold text-white"
                 style={{ fontFamily: "'Clash Display', sans-serif" }}>
                 Who I Am
              </h2>
              <div className="divider mt-6 max-w-xs" />
           </div>

           <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Text */}
              <div className="reveal space-y-5">
                 <p className="text-[#888] text-lg leading-relaxed">
                    I'm a{" "}
                    <span style={{ color: "#e8e8e8" }}>Frontend Developer</span>{" "}
                    based in Tashkent, Uzbekistan, with 4+ years of experience
                    building scalable web applications. I specialize in
                    transforming complex ideas into seamless, performant UIs.
                 </p>
                 <p className="text-[#888] leading-relaxed">
                    My focus is on{" "}
                    <span style={{ color: "#00ff88" }}>React and Next.js</span>{" "}
                    ecosystems — from building component libraries to optimizing
                    Core Web Vitals. I care deeply about code quality,
                    accessibility, and the craft of frontend engineering.
                 </p>
                 <p className="text-[#888] leading-relaxed">
                    When I'm not coding, I explore design systems, contribute to
                    open source, and mentor junior developers.
                 </p>

                 <div className="pt-4 grid grid-cols-2 gap-3">
                    {[
                       ["Location", "Tashkent, UZ"],
                       ["Focus", "Frontend / UI"],
                       ["Availability", "Open to work"],
                       ["Languages", "Uzbek,Russian, English"],
                    ].map(([key, val]) => (
                       <div key={key} className="flex gap-2 items-start">
                          <span
                             style={{
                                color: "#00ff88",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 11,
                                marginTop: 3,
                             }}>
                             ▹
                          </span>
                          <div>
                             <div
                                className="text-xs text-[#444] uppercase tracking-wider mb-0.5"
                                style={{
                                   fontFamily: "'JetBrains Mono', monospace",
                                }}>
                                {key}
                             </div>
                             <div className="text-sm text-[#ccc]">{val}</div>
                          </div>
                       </div>
                    ))}
                 </div>

                 <div className="pt-4">
                    <a
                       href="/cv.pdf"
                       className="inline-flex items-center gap-2 text-sm text-[#00ff88] border-b border-[#00ff88]/30 hover:border-[#00ff88] pb-0.5 transition-all"
                       style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                       Download CV
                       <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none">
                          <path
                             d="M6 1v7M2 8l4 3 4-3"
                             stroke="currentColor"
                             strokeWidth="1.5"
                             strokeLinecap="round"
                             strokeLinejoin="round"
                          />
                       </svg>
                    </a>
                 </div>
              </div>

              {/* Avatar card */}
              <div className="reveal flex justify-center">
                 <div className="relative">
                    {/* Main card */}
                    <div
                       className="w-72 h-80 border border-[#1a1a1a] relative overflow-hidden accent-glow-box"
                       style={{ background: "#0d0d0d" }}>
                       {/* Code decoration inside */}
                       <div className="absolute inset-0 flex items-center justify-center">
                          <pre
                             className="text-left p-6 text-xs leading-relaxed"
                             style={{
                                fontFamily: "'JetBrains Mono', monospace",
                             }}>
                             <code>
                                <span style={{ color: "#555" }}>
                                   {"// dev.profile"}
                                </span>
                                {"\n"}
                                <span style={{ color: "#888" }}>
                                   {"const "}
                                </span>
                                <span style={{ color: "#00ff88" }}>
                                   {"dima"}
                                </span>
                                <span style={{ color: "#888" }}>{" = {"}</span>
                                {"\n"}
                                <span style={{ color: "#888" }}>
                                   {"  name: "}
                                </span>
                                <span style={{ color: "#e8a87c" }}>
                                   {"'Qodirov Dilmurod'"}
                                </span>
                                <span style={{ color: "#555" }}>{","}</span>
                                {"\n"}
                                <span style={{ color: "#888" }}>
                                   {"  role: "}
                                </span>
                                <span style={{ color: "#e8a87c" }}>
                                   {"'Frontend Dev'"}
                                </span>
                                <span style={{ color: "#555" }}>{","}</span>
                                {"\n"}
                                <span style={{ color: "#888" }}>
                                   {"  stack: ["}
                                </span>
                                {"\n"}
                                <span style={{ color: "#e8a87c" }}>
                                   {"    'React'"}
                                </span>
                                <span style={{ color: "#555" }}>{","}</span>
                                {"\n"}
                                <span style={{ color: "#e8a87c" }}>
                                   {"    'Next.js'"}
                                </span>
                                <span style={{ color: "#555" }}>{","}</span>
                                {"\n"}
                                <span style={{ color: "#e8a87c" }}>
                                   {"    'TypeScript'"}
                                </span>
                                {"\n"}
                                <span style={{ color: "#888" }}>{"  ],"}</span>
                                {"\n"}
                                <span style={{ color: "#888" }}>
                                   {"  open: "}
                                </span>
                                <span style={{ color: "#7ec8e8" }}>
                                   {"true"}
                                </span>
                                {"\n"}
                                <span style={{ color: "#888" }}>{"}"}</span>
                             </code>
                          </pre>
                       </div>
                    </div>

                    {/* Decorative offset border */}
                    <div className="absolute -bottom-3 -right-3 w-72 h-80 border border-[#00ff88]/15 -z-10" />
                 </div>
              </div>
           </div>
        </div>
     </section>
  );
}

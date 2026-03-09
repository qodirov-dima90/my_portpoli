"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Core",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 96 },
    ],
  },
  {
    category: "Styling",
    skills: [
      { name: "Tailwind CSS", level: 94 },
      { name: "CSS / Sass", level: 90 },
      { name: "Framer Motion", level: 82 },
      { name: "Styled Components", level: 78 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Figma", level: 75 },
      { name: "Webpack / Vite", level: 80 },
      { name: "Testing (Jest)", level: 72 },
    ],
  },
];

const tools = [
  "React", "Next.js", "TypeScript", "Tailwind CSS",
  "Framer Motion", "Zustand", "React Query", "Storybook",
  "Radix UI", "Headless UI", "Zod", "React Hook Form",
  "Vercel", "GitHub Actions", "Figma", "Vitest",
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            // Animate bars
            e.target.querySelectorAll<HTMLElement>(".skill-bar").forEach((bar) => {
              const w = bar.getAttribute("data-width") || "0";
              setTimeout(() => { bar.style.width = w + "%"; }, 300);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16">
          <p className="section-num mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            03. Skills
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            Tech Arsenal
          </h2>
          <div className="divider mt-6 max-w-xs" />
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {skillGroups.map((group) => (
            <div key={group.category} className="reveal">
              <div className="mb-6 pb-3 border-b border-[#1a1a1a]">
                <span
                  className="text-xs uppercase tracking-widest text-[#555]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {group.category}
                </span>
              </div>
              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-[#ccc]">{skill.name}</span>
                      <span
                        className="text-xs"
                        style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00ff88" }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-px bg-[#1a1a1a] relative overflow-hidden">
                      <div
                        className="skill-bar absolute left-0 top-0 h-full transition-all duration-1000 ease-out"
                        data-width={skill.level}
                        style={{
                          width: "0%",
                          background: "linear-gradient(90deg, #00ff88, #00cc6a)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tag cloud */}
        <div className="reveal">
          <p className="text-xs text-[#444] uppercase tracking-widest mb-6" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Also worked with —
          </p>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool, i) => (
              <span
                key={tool}
                className="tech-tag hover:bg-[#00ff88]/10 hover:border-[#00ff88]/40 transition-all duration-200 cursor-default"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

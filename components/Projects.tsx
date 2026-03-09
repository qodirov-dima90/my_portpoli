"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    num: "01",
    title: "ShopFlow",
    description:
      "Full-featured e-commerce platform with real-time inventory management, animated product galleries, and a seamless checkout experience. Achieved 98 Lighthouse score.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Stripe"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    num: "02",
    title: "TaskBoard Pro",
    description:
      "Kanban-style project management tool with drag-and-drop, real-time collaboration via WebSockets, and customizable workflows.",
    tags: ["React", "Zustand", "Socket.io", "Tailwind"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    num: "03",
    title: "Analytics Dashboard",
    description:
      "Data visualization dashboard with 20+ interactive chart types, dark/light mode, and exportable reports for SaaS businesses.",
    tags: ["Next.js", "Recharts", "REST API", "CSS Modules"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    num: "04",
    title: "DevBlog CMS",
    description:
      "MDX-powered blog platform with full-text search, syntax highlighting, reading progress, and newsletter integration.",
    tags: ["Next.js", "MDX", "Contentlayer", "Algolia"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    num: "05",
    title: "UI Component Library",
    description:
      "Open-source React component library with 40+ accessible, customizable components. Used by 500+ developers on GitHub.",
    tags: ["React", "TypeScript", "Storybook", "Radix UI"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    num: "06",
    title: "Weather App",
    description:
      "Minimalist weather application with animated weather states, 7-day forecast, and geolocation-based detection.",
    tags: ["React", "OpenWeather API", "Framer Motion"],
    link: "#",
    github: "#",
    featured: false,
  },
];

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M5 2H2v10h10V9M8 2h4m0 0v4M8 6l4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-32 px-6 bg-[#090909]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16">
          <p className="section-num mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            02. Work
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            Featured Projects
          </h2>
          <div className="divider mt-6 max-w-xs" />
        </div>

        {/* Featured */}
        <div className="space-y-6 mb-20">
          {featured.map((project) => (
            <div
              key={project.title}
              className="reveal project-card border border-[#1a1a1a] p-8 md:p-10 relative overflow-hidden group"
              style={{ background: "#0c0c0c" }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 20% 50%, rgba(0,255,136,0.04) 0%, transparent 60%)" }} />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="text-xs"
                      style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00ff88" }}
                    >
                      {project.num}
                    </span>
                    <span className="w-8 h-px bg-[#00ff88]/30" />
                    <span className="text-xs text-[#444] uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      Featured
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-bold text-white mb-3 group-hover:text-[#00ff88] transition-colors duration-300"
                    style={{ fontFamily: "'Clash Display', sans-serif" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-[#666] leading-relaxed max-w-xl">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="flex md:flex-col items-center gap-3 md:gap-4 pt-1">
                  <a
                    href={project.github}
                    className="text-[#555] hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href={project.link}
                    className="text-[#555] hover:text-[#00ff88] transition-colors"
                    aria-label="Live preview"
                  >
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other projects grid */}
        <div className="reveal mb-10">
          <p className="text-[#555] text-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Other noteworthy work —
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <div
              key={project.title}
              className="reveal project-card border border-[#1a1a1a] p-6 flex flex-col justify-between"
              style={{ background: "#0c0c0c", transitionDelay: `${i * 80}ms` }}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span
                    className="text-xs"
                    style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00ff88" }}
                  >
                    {project.num}
                  </span>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-[#444] hover:text-white transition-colors">
                      <GithubIcon />
                    </a>
                    <a href={project.link} className="text-[#444] hover:text-[#00ff88] transition-colors">
                      <ExternalIcon />
                    </a>
                  </div>
                </div>
                <h3
                  className="text-lg font-semibold text-white mb-2"
                  style={{ fontFamily: "'Clash Display', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#555] leading-relaxed">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="tech-tag" style={{ fontSize: 10 }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

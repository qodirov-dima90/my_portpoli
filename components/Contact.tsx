"use client";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("alex.chen@dev.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { label: "GitHub", href: "#", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    )},
    { label: "LinkedIn", href: "#", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    )},
    { label: "Twitter", href: "#", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )},
  ];

  return (
    <section id="contact" className="py-32 px-6 bg-[#090909]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16">
          <p className="section-num mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            04. Contact
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            Let's Work Together
          </h2>
          <div className="divider mt-6 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div className="reveal space-y-6">
            <p className="text-[#777] text-lg leading-relaxed">
              I'm currently open to new opportunities — freelance projects,
              full-time roles, or interesting collaborations. Drop me a message
              and let's build something great.
            </p>

            {/* Email copy */}
            <div
              onClick={copyEmail}
              className="group flex items-center justify-between p-5 border border-[#1a1a1a] hover:border-[#00ff88]/30 cursor-pointer transition-all duration-200"
              style={{ background: "#0c0c0c" }}
            >
              <div>
                <p className="text-xs text-[#444] mb-1 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Email
                </p>
                <p className="text-[#ccc] group-hover:text-white transition-colors">
                  dimakpservis90@.com
                </p>
              </div>
              <span className="text-xs px-3 py-1.5 border border-[#333] text-[#555] group-hover:border-[#00ff88]/50 group-hover:text-[#00ff88] transition-all" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {copied ? "Copied!" : "Copy"}
              </span>
            </div>

            {/* Socials */}
            <div>
              <p className="text-xs text-[#444] mb-4 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Socials
              </p>
              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 flex items-center justify-center border border-[#1a1a1a] text-[#555] hover:text-white hover:border-[#333] transition-all duration-200"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right - form */}
          <div className="reveal">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4"
            >
              {[
                { label: "Name", type: "text", placeholder: "Your name" },
                { label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-xs text-[#555] mb-2 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 bg-[#0c0c0c] border border-[#1a1a1a] text-[#ccc] text-sm placeholder-[#333] focus:outline-none focus:border-[#00ff88]/40 transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs text-[#555] mb-2 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-[#0c0c0c] border border-[#1a1a1a] text-[#ccc] text-sm placeholder-[#333] focus:outline-none focus:border-[#00ff88]/40 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#00ff88] text-[#080808] text-sm font-semibold hover:bg-[#00cc6a] transition-colors duration-200 tracking-wide"
                style={{ fontFamily: "'General Sans', sans-serif" }}
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

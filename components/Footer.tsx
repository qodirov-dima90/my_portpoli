export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[#111]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="text-xs text-[#333] tracking-widest"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          © 2024 Qodirov Dilmurod — Designed & Built with ♥
        </span>
        <span
          className="text-xs text-[#333]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Next.js · TypeScript · Tailwind CSS
        </span>
      </div>
    </footer>
  );
}

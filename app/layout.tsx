import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qodirov Dilmurod — Frontend Developer",
  description: "Frontend Developer specializing in React, Next.js and modern web experiences.",
  keywords: ["Frontend Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Qodirov Dilmurod" }],
  openGraph: {
    title: "Qodirov Dilmurod — Frontend Developer",
    description: "Building delightful web experiences with React & Next.js",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="noise">{children}</body>
    </html>
  );
}

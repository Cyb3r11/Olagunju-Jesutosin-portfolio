import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description:
    "Personal portfolio of Jesutosin Olagunju, showcasing software development projects, technical skills, experience, and contact information.",
  keywords: ["Software Developer", "Portfolio", "Next.js", "Python", "Machine Learning", "Nigeria"],
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: "Explore my projects, skills, experience, and ways to work with me.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

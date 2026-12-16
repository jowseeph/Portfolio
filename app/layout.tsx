import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile } from "@/lib/data";

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description = `${profile.name}: ${profile.course} student at ${profile.school}. Portfolio of web projects.`;
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: `${profile.name} | Portfolio`, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: { title: `${profile.name} | Portfolio`, description, type: "website", url: site },
  twitter: { card: "summary", title: `${profile.name} | Portfolio`, description },
};
export const viewport: Viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} style={{ ["--font-sans" as string]: "var(--font-geist-sans)", ["--font-mono" as string]: "var(--font-geist-mono)" }}>
      <body>{children}</body>
    </html>
  );
}

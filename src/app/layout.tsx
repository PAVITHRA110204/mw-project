import type { Metadata } from "next";
import { Figtree, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const heading = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});

const editorialSerif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-editorial-serif",
});

export const metadata: Metadata = {
  title: "MW Wraps — Transforming Workspaces",
  description:
    "Complete corporate interior, branding and workspace solutions under one roof. Glass, signage, wallpapers, partitions, fabrication, and branding.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${heading.variable} ${editorialSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}

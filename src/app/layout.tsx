import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Pradeep Kumar | AI Developer & Full-Stack Engineer",
  description:
    "I build intelligent systems, AI agents, and modern web experiences that solve real-world problems.",
  keywords: [
    "Pradeep Kumar",
    "AI Developer",
    "Full Stack Engineer",
    "Next.js",
    "React",
    "TypeScript",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text-primary">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

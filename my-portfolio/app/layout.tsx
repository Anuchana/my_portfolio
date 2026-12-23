import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import { Navbar1 } from "@/components/ui/navbar-1";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Shavinda | Computer Science Undergraduate",
  description:
    "Portfolio of Shavinda, a Computer Science and Engineering undergraduate at the University of Moratuwa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-nav-ink px-5 py-3 text-sm font-medium text-nav-surface shadow-lg transition-transform duration-200 focus:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-nav-surface focus-visible:ring-offset-2 focus-visible:ring-offset-nav-ink motion-reduce:transition-none"
        >
          Skip to content
        </a>
        <Navbar1 />
        {children}
      </body>
    </html>
  );
}

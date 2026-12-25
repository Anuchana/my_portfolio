import type { Metadata, Viewport } from "next";
import { cacheLife } from "next/cache";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

import Footer from "@/components/ui/footer";
import { Navbar1 } from "@/components/ui/navbar-1";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: `${siteName} Portfolio`,
  authors: [{ name: siteName }],
  creator: siteName,
  keywords: [
    "Shyavinda",
    "portfolio",
    "computer science",
    "software engineering",
    "full-stack developer",
    "University of Moratuwa",
    "Sri Lanka",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#eae9e5",
  colorScheme: "light",
};

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const year = await getCopyrightYear();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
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
        <Footer year={year} />
      </body>
    </html>
  );
}

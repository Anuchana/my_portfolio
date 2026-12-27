import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import AboutWindow from "@/components/sections/AboutWindow";
import Projects from "@/components/sections/Projects";
import MyStack from "@/components/sections/Mystack";
import Experience from "@/components/sections/Experiences";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import GallerySection from "@/components/sections/GallerySection";
import SectionReveal from "@/components/ui/section-reveal";
import { siteDescription, siteName, siteUrl, siteTitle } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  jobTitle: "Computer Science and Engineering Undergraduate",
  description: siteDescription,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Moratuwa",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "LK",
  },
  knowsAbout: [
    "Software Engineering",
    "Full-Stack Development",
    "React",
    "Next.js",
    "Spring Boot",
    "Python",
    "Django",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SectionReveal />
      <main id="main-content" className="flex flex-1 flex-col">
        <HeroSection />
        <AboutWindow />
        <Projects />
        <MyStack />
        <Experience />
        <Education />
        <GallerySection />
        <Contact />
      </main>
    </>
  );
}

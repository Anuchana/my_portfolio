import SculptureHero from "@/components/ui/liquid-sculpture-hero";
import { heroData } from "@/data/hero-data";

/** Space kept clear for the fixed floating Navbar1. */
const NAV_CLEARANCE = 92;

export function HeroSection() {
  return (
    <SculptureHero
      eyebrow={heroData.eyebrow}
      headline={heroData.headline}
      headlineAccent={heroData.headlineAccent}
      body={heroData.description}
      primaryCta={heroData.primaryCta}
      secondaryCta={heroData.secondaryCta}
      hint={heroData.hint}
      hintTouch={heroData.hintTouch}
      backdropText={heroData.backdropText}
      imageAlt={heroData.imageAlt}
      imageBackground={heroData.imageBackground}
      topInset={NAV_CLEARANCE}
      theme="light"
      headingFont="var(--font-geist-sans)"
      accentFont="var(--font-instrument-serif)"
      bodyFont="var(--font-geist-sans)"
      loadFonts={false}
      showCredit={false}
    />
  );
}

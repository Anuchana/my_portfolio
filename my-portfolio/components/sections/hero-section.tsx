import SculptureHero from "@/components/ui/liquid-sculpture-hero";
import { heroData } from "@/data/hero-data";

/** Space kept clear for the fixed floating Navbar1 (top padding + pill height). */
const NAV_CLEARANCE = 98;

export function HeroSection() {
  return (
    <SculptureHero
      eyebrow=""
      headline={heroData.headline}
      headlineAccent={heroData.headlineAccent}
      body={heroData.description}
      primaryCta={heroData.primaryCta}
      secondaryCta={null}
      hint=""
      hintTouch=""
      backdropText={heroData.backdropText}
      imageAlt={heroData.imageAlt}
      imageBackground={heroData.imageBackground}
      topInset={NAV_CLEARANCE}
      theme="light"
      headingFont="var(--font-heading)"
      accentFont="var(--font-serif)"
      bodyFont="var(--font-body)"
      loadFonts={false}
      showCredit={false}
    />
  );
}

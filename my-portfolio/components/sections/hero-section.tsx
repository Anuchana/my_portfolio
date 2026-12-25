import SculptureHero from "@/components/ui/liquid-sculpture-hero";
import { heroData } from "@/data/hero-data";

/** Space kept clear for the fixed floating Navbar1 (top padding + pill height). */
const NAV_CLEARANCE = 98;

export function HeroSection() {
  return (
    <SculptureHero
      headline={heroData.headline}
      body={heroData.description}
      primaryCta={heroData.primaryCta}
      backdropText={heroData.backdropText}
      imageAlt={heroData.imageAlt}
      imageBackground={heroData.imageBackground}
      topInset={NAV_CLEARANCE}
      headingFont="var(--font-heading)"
      accentFont="var(--font-serif)"
      bodyFont="var(--font-body)"
    />
  );
}

export type HeroAction = {
  label: string;
  href: string;
  /** Open in a new tab. Use for PDFs and external sites. */
  external?: boolean;
};

export type HeroData = {
  /** Use \n for a deliberate line break in the headline. */
  headline: string;
  /** Use \n for a deliberate line break between phrases. */
  description: string;
  primaryCta: HeroAction;
  /** Giant faint word behind the sculpture. Leave empty to hide it. */
  backdropText: string;
  imageAlt: string;
  /** Flat background colour inside the sculpture image. */
  imageBackground: string;
};

export const heroData: HeroData = {
  headline: "Hi, I'm Anuchana",
  description:
    "A curious mind with a passion for technology, exploring computer engineering, system architecture, cybersecurity, and computational technologies while always seeking to learn and build something meaningful.",
  primaryCta: { label: "View my work", href: "/#projects" },
  backdropText: "Anuchana",
  imageAlt: "Abstract sculpture of interwoven metallic filaments and particles",
  imageBackground: "#EAE9E7",
};

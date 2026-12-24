export type HeroAction = {
  label: string;
  href: string;
  /** Open in a new tab. Use for PDFs and external sites. */
  external?: boolean;
};

export type HeroData = {
  /** Use \n for a deliberate line break in the headline. */
  headline: string;
  /** Text inside the headline to set in the italic display face. */
  headlineAccent: string;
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
  headline: "Hi, I'm Shavinda",
  headlineAccent: "Shavinda",
  description:
    "Computer Science and Engineering undergraduate at the University\nof Moratuwa. I build accessible, thoughtful web experiences.",
  primaryCta: { label: "View my work", href: "/#projects" },
  backdropText: "",
  imageAlt: "Abstract sculpture of interwoven metallic filaments and particles",
  imageBackground: "#EAE9E7",
};

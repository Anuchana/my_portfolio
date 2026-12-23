export type HeroAction = {
  label: string;
  href: string;
  /** Open in a new tab. Use for PDFs and external sites. */
  external?: boolean;
};

export type HeroData = {
  eyebrow: string;
  /** Use \n for a line break in the headline. */
  headline: string;
  /** Text inside the headline to set in the italic display face. */
  headlineAccent: string;
  description: string;
  primaryCta: HeroAction;
  secondaryCta: HeroAction;
  hint: string;
  hintTouch: string;
  /** Giant faint word behind the sculpture. Leave empty to hide it. */
  backdropText: string;
  imageAlt: string;
  /** Flat background colour inside the sculpture image. */
  imageBackground: string;
};

export const heroData: HeroData = {
  eyebrow: "Computer Science undergraduate",
  headline: "Welcome to my portfolio\nI'm Anuchana",
  headlineAccent: "Shavinda",
  description:
    "I'm a Computer Science and Engineering undergraduate at the University of Moratuwa, building accessible and thoughtful digital experiences.",
  primaryCta: { label: "View my work", href: "/#projects" },
  secondaryCta: { label: "Get in touch", href: "/#contact" },
  hint: "Move across the form",
  hintTouch: "Touch the form",
  backdropText: "Anuchana",
  imageAlt: "Abstract sculpture of interwoven metallic filaments and particles",
  imageBackground: "#EAE9E7",
};

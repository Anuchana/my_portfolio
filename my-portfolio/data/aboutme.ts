export type AboutMe = {
  label: string;
  headingPrefix: string;
  headingEmphasis: string;
  paragraphs: string[];
  photo: {
    src: string;
    alt: string;
  };
  resumeHref: string;
  ctaLabel: string;
  secondaryLink: {
    label: string;
    href: string;
  };
};

export const aboutMe: AboutMe = {
  label: "Seat 1A · About me",
  headingPrefix: "Next stop: ",
  headingEmphasis: "Flight log",
  paragraphs: [
    "I'm Shyavinda Anuchana, a Computer Science and Engineering undergraduate at the University of Moratuwa. My interests span software engineering, system architecture, cybersecurity, and aerospace computing, driven by curiosity and a passion for exploring how technology works."
   ],
  photo: {
    src: "/images/bio/Profile.webp",
    alt: "Portrait of Shavinda",
  },
  resumeHref: "/resume.pdf",
  ctaLabel: "Download CV",
  secondaryLink: {
    label: "View projects →",
    href: "#projects",
  },
};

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
  headingEmphasis: "full-stack engineer",
  paragraphs: [
    "I'm Shavinda, a Computer Science and Engineering undergraduate at the University of Moratuwa. I started with Django and Python, and I'm now building my way across the stack with React and Spring Boot.",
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

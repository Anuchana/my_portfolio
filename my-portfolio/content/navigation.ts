export type NavLink = {
  label: string;
  href: string;
};

export type Navigation = {
  name: string;
  links: NavLink[];
  resume: NavLink;
};

export const navigation: Navigation = {
  name: "Shavinda",
  links: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Education", href: "/#education" },
    { label: "Contact", href: "/#contact" },
  ],
  resume: { label: "Resume", href: "/resume.pdf" },
};

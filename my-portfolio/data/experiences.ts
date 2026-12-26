export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  /** Stored under public/images/experience/... */
  logo?: string;
  placeholderLabel?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "web & technology pillar member",
    role: "Web & Technology Pillar Memberr",
    organization: "Mora Spirit · University of Moratuwa",
    period: "October 2026 - Present",
    summary:
      "Contributed to web and technology initiatives, supporting digital platforms, technical activities, and technology-related operations within the organization.",
    logo: "/images/experiences/webdeveloper.webp",
    placeholderLabel: "Logo",
  },
  {
    id: "Team Coordination Member",
    role: "Team Coordination Member",
    organization: "CSE HIT THE GROUND · University of Moratuwa",
    period: "November 2026",
    summary:
      "Worked as part of the organizing team, coordinating with 99x representatives, facilitating communication, and supporting collaboration between the company and the event team.",
    logo: "/images/experiences/htg99x.webp",
    placeholderLabel: "Logo",
  },
  {
    id: "logistics lead",
    role: "Logistics Lead",
    organization: "ENIGMA 2026 · University of Moratuwa",
    period: "September 2026",
    summary:
      "Led logistics coordination and planning, overseeing event arrangements, resource management, and on-ground operations to ensure smooth execution of the event",
    logo: "/images/experiences/enigma.webp",
    placeholderLabel: "Logo",
  },
  {
    id: "anuradhapura district coordinator",
    role: "Anuradhapura District Coordinator",
    organization: "Soyuru Sathakara · Faculty of Engineering, University of Moratuwa",
    period: "January 2026",
    summary:
      "Coordinated district-level activities for an educational outreach initiative organized by the Faculty of Engineering, supporting primary school students in developing their mathematical skills through teaching and learning activities.",
    logo: "/images/experiences/soyuru.webp",
    placeholderLabel: "Logo",
  },
  {
    id: "school coordinating committee member",
    role: "School Coordinating Committee Member",
    organization: "Gammaddata IEEE API – Phase 04 · IEEE University of Moratuwa",
    period: "September 2025",
    summary:
      "Coordinated district-level activities for an educational outreach initiative organized by the Faculty of Engineering, supporting primary school students in developing their mathematical skills through teaching and learning activities.",
    logo: "/images/experiences/gammaddata.webp",
    placeholderLabel: "Logo",
  },
  {
    id: "volunteer",
    role: "Volunteer",
    organization: "MoraForesight 3.0 · IEEE University of Moratuwa",
    period: "July 2025",
    summary:
      "Contributed as a volunteer to MoraForesight 3.0, supporting the IEEE Student Branch's initiatives and activities. Recognized for my contribution and commitment to the project.",
    logo: "/images/experiences/foresight.webp",
    placeholderLabel: "Logo",
  }
];

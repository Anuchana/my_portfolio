export interface HonorItem {
  id: string;
  index: string; // e.g. "01", "02", "03"
  title: string;
  issuer: string;
  period: string;
  summary: string;
  /** Stored under public/images/... */
  image?: string;
}

export const honors: HonorItem[] = [
  {
    id: "sixth",
    index: "02",
    title: "6th Place – Cypher 4.0",
    issuer: "IEEE Kothalawela Defence University",
    period: "2026",
    summary:
      "Reached the finals in our first-ever Capture The Flag (CTF) competition as part of Team CyberPirates, securing 6th place nationally. Tackled cloud security challenges through collaborative problem-solving, ethical hacking, and hands-on cybersecurity exploration.",
    image: "/images/gallery/cypher.webp",
  },
];

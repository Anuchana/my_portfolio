export interface HonorItem {
  id: string;
  index: string; // e.g. "01", "02", "03"
  title: string;
  issuer: string;
  period: string;
  summary: string;
}

export const honors: HonorItem[] = [
  {
    id: "first-class",
    index: "01",
    title: "First Class Academic Standing",
    issuer: "Department of Computer Science & Engineering · University of Moratuwa",
    period: "2025-present",
    summary:
      "Achieved a cumulative GPA of 3.71/4.00 across the first three semesters of the Computer Science and Engineering programme, maintaining First Class academic standing.",
  },
  {
    id: "sixth",
    index: "02",
    title: "6th Place – Cypher 4.0",
    issuer: "IEEE Kothalawela Defence University",
    period: "2026",
    summary:
      "Reached the finals in our first-ever Capture The Flag (CTF) competition as part of Team CyberPirates, securing 6th place nationally. Tackled cloud security challenges through collaborative problem-solving, ethical hacking, and hands-on cybersecurity exploration.",
  },
  
];

export interface Paper {
  title: string;
  venue: string;
  year: number;
  role: "First Author" | "Co-author";
  topics: string[];
  blurb: string;
}

export const papers: Paper[] = [
  {
    title:
      "Comprehensive Analysis of SCADA System Data for Intrusion Detection Using Machine Learning",
    venue: "GJETA",
    year: 2025,
    role: "First Author",
    topics: ["SCADA", "Intrusion Detection", "Machine Learning", "OT Security"],
    blurb:
      "Applied supervised learning to SCADA telemetry to surface intrusion signals against the noise floor of normal operational traffic.",
  },
  {
    title: "Explainable AI for Automated Threat Hunting in Large-Scale IoT Ecosystems",
    venue: "IJCRT",
    year: 2025,
    role: "First Author",
    topics: ["Explainable AI", "Threat Hunting", "IoT Security"],
    blurb:
      "Pairs threat-hunting models with interpretability layers so analysts can act on — not just receive — model output at IoT scale.",
  },
  {
    title:
      "Predictive Analytics for Aging U.S. Electrical Infrastructure: Leveraging Machine Learning to Enhance Grid Resilience and Reliability",
    venue: "WJARR",
    year: 2023,
    role: "First Author",
    topics: ["Grid Reliability", "Predictive Maintenance", "Power Systems"],
    blurb:
      "Argues for predictive ML over reactive maintenance on aging US grid assets and frames a path from data to operational decisions.",
  },
  {
    title:
      "AI-Driven Advanced Python Pipeline for Windows Operating Systems Vulnerability Detection and Exploitation",
    venue: "MSARR",
    year: 2024,
    role: "Co-author",
    topics: ["Vulnerability Research", "Offensive Security", "Python"],
    blurb:
      "An AI-augmented Python pipeline that automates Windows-side vulnerability discovery and exploitation steps.",
  },
  {
    title:
      "Post-Quantum Cryptographic Algorithms for Secure Communication in Decentralized Blockchain and Cloud Infrastructure",
    venue: "IJCATR",
    year: 2022,
    role: "Co-author",
    topics: ["Post-Quantum Cryptography", "Blockchain", "Cloud Security"],
    blurb:
      "Surveys and evaluates post-quantum primitives for secure communication across decentralized blockchain and cloud environments.",
  },
];

export const reviewerRoles = [
  {
    name: "ICLR 2025 — Workshop on XAI4Science",
    detail: "Invited Peer Reviewer (OpenReview). Reviewed submissions on explainable AI and scientific discovery.",
  },
  {
    name: "Carnegie Mellon LTI Student Research Symposium 2025",
    detail:
      "Invited Peer Reviewer (OpenReview). Reviewed four NLP and ML submissions including LLM-based formal verification research.",
  },
  {
    name: "eCYBERMISSION (Army Educational Outreach Program)",
    detail: "Judge.",
  },
  {
    name: "Globee Awards — AI & Cybersecurity",
    detail: "Judge.",
  },
  {
    name: "SWE Pathfinder Award + 2025 WE Local Prague Poster Competition",
    detail: "Reviewer.",
  },
] as const;

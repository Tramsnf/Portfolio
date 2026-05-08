export const profile = {
  name: "Smart Idima",
  role: "Data Scientist & Full-Stack Engineer",
  tagline: "Shipping production ML, analytics, and security systems for the grid.",
  intro:
    "I architect production systems where data science, software engineering, and security meet. For the past two years that has been at Exelon (ComEd) — building an LLM-powered work order classification engine, a multi-model call center forecaster for Baltimore Gas and Electric, and RPRS, the unified analytics platform consolidating five legacy tools across relay engineering. Before that, eight years across software, security, and analytics roles in the US and Nigeria.",
  status: {
    label: "Currently",
    detail:
      "Architecting RPRS as sole engineer, building the Relay Failure Intelligence Dashboard, and contributing to an Equipment Prioritization Predictive Model.",
  },
  highlights: [
    { value: "8+", label: "Years across SW, security, data science" },
    { value: "5", label: "Peer-reviewed papers (3 first author)" },
    { value: "91", label: "REST endpoints architected for RPRS" },
    { value: "$500K", label: "JARM ops + capex savings delivered" },
  ],
  resumePath: "/resume.pdf",
} as const;

export type Profile = typeof profile;

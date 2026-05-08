export interface SkillGroup {
  title: string;
  blurb: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Machine Learning & AI",
    blurb: "From classical ensembles to LLM-driven pipelines validated against SME ground truth.",
    items: [
      "PyTorch",
      "scikit-learn",
      "XGBoost",
      "Random Forest",
      "Prophet",
      "LLM prompt engineering",
      "Confidence scoring",
      "SME validation loops",
      "Pandas",
      "NumPy",
      "Time-series forecasting (TimeSeriesSplit CV, recursive + direct-horizon)",
      "Feature engineering",
      "Natural language processing",
    ],
  },
  {
    title: "Full-Stack Engineering",
    blurb: "Production web apps, .NET APIs, and the glue between data and product.",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "C#",
      "Java",
      "SQL",
      "R",
      "Next.js",
      "React",
      "Tailwind CSS",
      ".NET 8 Minimal API",
      "REST API design",
      "Middleware architecture",
    ],
  },
  {
    title: "Data Infrastructure",
    blurb: "Schemas, pipelines, caching, and the boring plumbing that makes ML work.",
    items: [
      "PostgreSQL",
      "Oracle",
      "MySQL",
      "MongoDB",
      "EF Core 8",
      "Apache Spark",
      "Redis (L2 caching)",
      "IndexedDB",
      "ETL pipelines",
      "Schema migrations",
      "Dual-schema architecture",
      "OAuth 2.0 / MSAL ingestion",
    ],
  },
  {
    title: "Cloud & DevOps",
    blurb: "Cloud platforms, CI/CD, and test frameworks that catch real regressions.",
    items: [
      "AWS (EC2, S3, Lambda, DynamoDB)",
      "Azure (GIS, AD, DevOps Git)",
      "Google Cloud (Vertex AI)",
      "GitHub Actions CI/CD",
      "Playwright",
      "Jest",
      "xUnit",
      "k6",
      "Git",
      "Linux",
      "macOS",
      "Windows",
    ],
  },
  {
    title: "Security & Compliance",
    blurb: "Security work that survives an audit — controls, tooling, and incident response.",
    items: [
      "NERC CIP-007-6",
      "PRC-004 workflows",
      "JWT authentication",
      "Three-tier RBAC",
      "CSRF protection",
      "FluentValidation",
      "Rate limiting",
      "Immutable audit logging",
      "Metasploit",
      "Nmap",
      "Wireshark",
      "Snort",
      "Suricata",
      "OpenSSL",
      "IDS/IPS",
      "Firewalls",
      "Network analysis",
    ],
  },
  {
    title: "Analytics & Reporting",
    blurb: "Where the model output meets the people who run the business.",
    items: [
      "Power BI (DAX)",
      "Plotly",
      "Tableau",
      "Geospatial analytics (Azure GIS, GE Smallworld, PNI, CYME API/cympy)",
      "Jupyter Notebooks",
      "Matplotlib",
    ],
  },
];

export const certifications = [
  "CompTIA Security+",
  "Certified Ethical Hacking (zSecurity)",
  "CCNA",
  "Google Data Analytics",
  "IBM — Supervised Machine Learning (incl. Regression)",
  "IBM — Unsupervised Machine Learning",
  "IBM — Exploratory Data Analysis for ML",
  "Duke — Managing Big Data with MySQL",
  "Advanced Data Analysis with Generative AI",
  "Machine Learning with Big Data",
  "Spatial Analysis & Satellite Imagery in a GIS",
] as const;

export const memberships = ["NSBE", "ACM", "ISC2", "ASCE", "ISSA"] as const;

export const education = [
  {
    school: "Western Illinois University",
    degree: "M.S., Computer & Information Science (Minor: Cybersecurity)",
    start: "2022-01",
    end: "2023-08",
  },
  {
    school: "Allover Central Polytechnic",
    degree: "Higher National Diploma, Computer Science",
    start: "2017-11",
    end: "2019-11",
  },
  {
    school: "Allover Central Polytechnic",
    degree: "National Diploma, Computer Science",
    start: "2015-11",
    end: "2017-11",
  },
] as const;

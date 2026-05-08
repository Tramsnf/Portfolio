export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  outcome: string[];
  stack: string[];
  category: "ML/AI" | "Platform" | "Analytics" | "Security" | "Tooling";
  year: number;
  status: "Production" | "Shipped" | "Open Source" | "Research";
  links?: { label: string; href: string }[];
  github?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "rprs",
    title: "RPRS — Relay Performance Reporting System",
    tagline: "Five legacy tools collapsed into one NERC CIP-aligned analytics platform.",
    description:
      "RPRS is the unified relay-engineering analytics platform I architected and built as sole engineer at ComEd. It consolidates 5+ fragmented operational tools into one hub on a Next.js 16 / React 18 / TypeScript / .NET 8 stack with a dual-schema PostgreSQL 16 data model, automated Oracle and Microsoft Dataverse ingestion via OAuth 2.0 / MSAL, three-tier RBAC, PRC-004 audit compliance, and NERC CIP-007-6-aligned controls.",
    outcome: [
      "91 REST endpoints across 55+ backend services",
      "Six integrated modules in one platform",
      "Dual-schema PostgreSQL 16 data model",
      "Three-tier RBAC + immutable audit logging",
      "OAuth 2.0 / MSAL ingestion across Oracle + Dataverse",
    ],
    stack: [
      "Next.js 16",
      "React 18",
      "TypeScript",
      ".NET 8",
      "PostgreSQL 16",
      "Oracle",
      "Microsoft Dataverse",
      "OAuth 2.0",
      "MSAL",
      "EF Core 8",
    ],
    category: "Platform",
    year: 2025,
    status: "Production",
    featured: true,
  },
  {
    slug: "llm-work-order-engine",
    title: "LLM Work Order Classification Engine",
    tagline: "Free-text Corrective Maintenance records, classified end-to-end at sub-second latency.",
    description:
      "Production LLM pipeline that reads free-text work order descriptions, predicts Equipment Type, Failure Mode, and Root Cause codes, and matches each record to its Relay Identification Number in the equipment master database. The end-to-end pipeline spans enterprise work-order extraction, equipment-master joins, LLM inference with confidence scoring, and an SME validation workflow co-designed with field engineers and reliability analysts.",
    outcome: [
      "Sub-second per-record processing",
      "6x lift in root-cause data completeness (10% → 60%)",
      "100% Relay Identification Number traceability",
      "90%+ reduction in SME manual coding effort",
      "81.7% weighted accuracy on SME ground truth",
    ],
    stack: [
      "Python",
      "LLM prompt engineering",
      "Confidence scoring",
      "Pandas",
      "PostgreSQL",
      "Oracle",
    ],
    category: "ML/AI",
    year: 2025,
    status: "Production",
    featured: true,
  },
  {
    slug: "bge-call-forecasting",
    title: "BGE Call Center Volume Forecasting",
    tagline: "Three-model ensemble replacing a regression baseline — daily staffing, live in Power BI.",
    description:
      "A multi-model forecasting system for Baltimore Gas and Electric's Care Center. ~45 engineered features (cyclic encodings, holiday adjacency, weather regressors with lags, and nine target-lag windows with rolling statistics) feed a Prophet + XGBoost (on log1p-transformed targets) + Random Forest ensemble, validated through 5-fold TimeSeriesSplit cross-validation for 4-day horizons. ~14M historical call records flow into a live Power BI dashboard consumed daily by Care Center leadership.",
    outcome: [
      "Replaces a basic regression baseline",
      "~45 engineered features across 4 feature families",
      "5-fold TimeSeriesSplit CV for 4-day forecasts",
      "~14M historical records processed",
      "Live Power BI dashboard in daily use",
    ],
    stack: ["Python", "Prophet", "XGBoost", "Random Forest", "scikit-learn", "Power BI", "DAX"],
    category: "ML/AI",
    year: 2025,
    status: "Production",
    featured: true,
  },
  {
    slug: "jarm",
    title: "JARM — Jurisdictional Analysis & Risk Mitigation",
    tagline: "Predictive analytics for risk identification and resource optimization.",
    description:
      "Delivered with planning and engineering teams. JARM applies predictive analytics to identify operational risk and optimize resources across jurisdictional boundaries, generating measurable savings on both operations and capital expenditure.",
    outcome: [
      "~$500K in operational + capital savings",
      "30% gain in execution efficiency",
      "Predictive analytics for risk identification",
    ],
    stack: ["Python", "scikit-learn", "Geospatial analytics"],
    category: "Analytics",
    year: 2024,
    status: "Shipped",
    featured: true,
  },
  {
    slug: "gis-analytics",
    title: "GIS Analytics Application",
    tagline: "3 days → 10 minutes for the Product Design Link process.",
    description:
      "A GIS-based analytics application for infrastructure and environmental projects, with spatial intersections, CRS validation, and multi-threaded geodatabase loading. Compressed a previously 5-month task into hours.",
    outcome: [
      "Product Design Link: 3 days → 10 minutes",
      "5-month manual task done in hours",
      "Multi-threaded geodatabase loader",
    ],
    stack: ["Python", "Azure GIS", "GE Smallworld", "PNI"],
    category: "Analytics",
    year: 2024,
    status: "Shipped",
  },
  {
    slug: "transformer-asset-framework",
    title: "Transformer Asset Management Framework",
    tagline: "Clustering + Dynamic Time Warping on AMI smart-meter data.",
    description:
      "An analytical framework that applies clustering and Dynamic Time Warping to large-scale AMI smart-meter data to identify overload patterns and at-risk transformers, presented to operations to inform preventive maintenance.",
    outcome: [
      "Identified at-risk transformers from AMI patterns",
      "Informed preventive-maintenance strategy",
      "Improved grid reliability + equipment life",
    ],
    stack: ["Python", "scikit-learn", "DTW", "AMI smart-meter data"],
    category: "Analytics",
    year: 2024,
    status: "Shipped",
  },
  {
    slug: "ocr-automation",
    title: "OCR + CNN Engineering-Data Automation",
    tagline: "40 hours of manual data entry, replaced by under 10 minutes of pipeline.",
    description:
      "End-to-end automation system that ingests unformatted engineering data, then extracts, classifies, and structures it with Regex + Tesseract OCR + Google Geocoding + CNN models. Combined with Azure GIS, Azure RI, GE Smallworld, and PNI integrations to push line drawings into geospatial databases.",
    outcome: [
      "40 hours/week → under 10 minutes",
      "Regex + OCR + CNN + geocoding pipeline",
      "Direct write into geospatial databases",
    ],
    stack: ["Python", "Java", "Tesseract OCR", "CNN", "Google Geocoding"],
    category: "ML/AI",
    year: 2023,
    status: "Shipped",
  },
  {
    slug: "receipts",
    title: "Receipts — Observability for AI Coding Agents",
    tagline: "Production observability, change tracking, and codebase memory for any AI coding agent.",
    description:
      "An open-source skill that gives AI coding agents — Claude Code, Cursor, Cline, Roo, OpenHands, Windsurf — production-grade observability. It provides an audit trail for every change, structured logs that survive across sessions, and a persistent codebase memory that lets the next agent walk into your repo with full context.",
    outcome: [
      "Portable across major coding agents",
      "Structured audit trail per change",
      "Persistent codebase memory",
    ],
    stack: ["Shell", "Python", "Markdown", "JSON Schema"],
    category: "Tooling",
    year: 2025,
    status: "Open Source",
    github: "https://github.com/Tramsnf/Receipts",
    links: [{ label: "Open on GitHub", href: "https://github.com/Tramsnf/Receipts" }],
    featured: true,
  },
  {
    slug: "nexustyper-pro",
    title: "NexusTyper Pro",
    tagline: "Polished Python desktop app with a packaged installer.",
    description:
      "A Python desktop application I shipped with a Windows installer (Inno Setup) and shell automation around the build. Public source on GitHub.",
    outcome: [
      "Cross-environment Python build",
      "Inno Setup installer pipeline",
      "Public on GitHub",
    ],
    stack: ["Python", "Shell", "Inno Setup"],
    category: "Tooling",
    year: 2025,
    status: "Open Source",
    github: "https://github.com/Tramsnf/NexusTyper-Pro",
    links: [{ label: "Open on GitHub", href: "https://github.com/Tramsnf/NexusTyper-Pro" }],
  },
  {
    slug: "claurst",
    title: "claurst — Terminal Coding Agent in Rust",
    tagline: "A Rust take on the terminal coding-agent pattern, with a writeup of the Claude Code source-map leak.",
    description:
      "Rust implementation of a terminal coding agent, paired with a long-form breakdown of the Claude Code source-map leak via npm. Both code and writeup live publicly.",
    outcome: ["Public Rust implementation", "Companion writeup of the leak"],
    stack: ["Rust"],
    category: "Tooling",
    year: 2025,
    status: "Open Source",
    github: "https://github.com/Tramsnf/claurst",
    links: [{ label: "Open on GitHub", href: "https://github.com/Tramsnf/claurst" }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

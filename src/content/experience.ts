export interface ExperienceRole {
  company: string;
  title: string;
  team?: string;
  location?: string;
  start: string;
  end: string | "Present";
  bullets: string[];
  stack?: string[];
}

export const experience: ExperienceRole[] = [
  {
    company: "Exelon Corp (ComEd)",
    title: "Data Scientist — Real Time Analyst",
    start: "2024-07",
    end: "Present",
    bullets: [
      "Deployed an LLM-powered work order classification engine to production (March 2025) that predicts Equipment Type, Failure Mode, and Root Cause from free-text and matches each record to its Relay Identification Number — sub-second per-record latency feeding Transmission and Substation analytics.",
      "Lifted root-cause data completeness 6x (10% → 60%), achieved 100% RIN traceability where no automated mapping existed, and cut SME manual coding effort by over 90%. Validated against an SME-labeled ground truth at 81.7% weighted accuracy (93% Equipment Type, 80% Failure Mode, 73% Root Cause).",
      "Designed and shipped a multi-model call center volume forecasting system for Baltimore Gas and Electric — Prophet + XGBoost (log1p) + Random Forest, ~45 engineered features, 5-fold TimeSeriesSplit CV, 4-day forecasts. Processed ~14M historical call records into a Power BI dashboard consumed daily by Care Center leadership.",
      "Architected the unified analytics database from scratch — bulk SQL extraction, cleaning, ETL, dual-schema target model — pulling relay event, failure, SCADA, and operational data from Oracle and other source systems, in coordination with upstream data owners across multiple operating divisions.",
      "Sole engineer on RPRS: 91 REST endpoints across 55+ backend services, six integrated modules, dual-schema PostgreSQL 16 model on a Next.js 16 / React 18 / TypeScript / .NET 8 stack. Designed NERC CIP-007-6-aligned controls with three-tier RBAC, PRC-004 audit compliance, and automated Oracle + Microsoft Dataverse ingestion (OAuth 2.0 / MSAL).",
    ],
    stack: [
      "Python",
      "PyTorch",
      "XGBoost",
      "Prophet",
      "Random Forest",
      "TypeScript",
      "Next.js 16",
      ".NET 8",
      "PostgreSQL 16",
      "Oracle",
      "Power BI",
      "OAuth 2.0",
    ],
  },
  {
    company: "Exelon Corp (ComEd)",
    title: "Associate Engineer",
    team: "REACTS · AMI · DER",
    start: "2023-10",
    end: "2024-07",
    bullets: [
      "Built a GIS-based analytics application — spatial intersections, CRS validation, multi-threaded geodatabase loading — that reduced the Product Design Link process from 3 days to 10 minutes and let employees finish a previously 5-month task in hours.",
      "Delivered the Jurisdictional Analysis and Risk Mitigation System (JARM) with planning and engineering teams: ~$500K in operational and capex savings, 30% execution-efficiency gain through predictive analytics for risk identification.",
      "Designed an analytical framework for transformer asset management — clustering and Dynamic Time Warping on AMI smart-meter data — surfacing overload patterns and at-risk transformers; presented findings to operations to inform preventive maintenance.",
      "Automated power-system validation against external benchmarks with a Python toolkit on the CYME API (cympy), batch-processing hundreds of grid models, fixing model issues (hidden sources, standardized spotloads), and performing automated load allocation with power-factor adjustments.",
    ],
    stack: ["Python", "Azure GIS", "GE Smallworld", "PNI", "CYME API", "scikit-learn", "DTW"],
  },
  {
    company: "Exelon Corp (ComEd)",
    title: "Data Analytics & Engineering Intern",
    start: "2023-06",
    end: "2023-08",
    bullets: [
      "Shipped an AI-powered automation system that collapsed manual data entry from 40 hours/week to under 10 minutes — Regex + Tesseract OCR + Google Geocoding + CNN models extracting, classifying, and structuring unformatted engineering data.",
      "Built end-to-end digitization strategies combining Azure GIS, Azure RI, GE Smallworld, and PNI with Python/Java automation, partnered with planning and engineering to integrate line drawings into geospatial databases.",
    ],
    stack: ["Python", "Java", "Tesseract OCR", "CNN", "Google Geocoding", "Azure GIS"],
  },
  {
    company: "ALAT by Wema Bank PLC",
    title: "Security Engineer Intern",
    start: "2021-01",
    end: "2021-12",
    bullets: [
      "Conducted security risk assessments on 50+ lab devices and deployed detection tooling (Metasploit, Nmap, OpenSSL), achieving a 47% reduction in security incidents.",
      "Implemented and tuned firewalls and IDS/IPS — 20% drop in security risk, 25–30% improvement in system uptime.",
      "Designed network analysis workflows with Wireshark, Snort, and Suricata for intrusion detection; investigated and resolved 100+ incidents within a 2-hour service-restoration target (35% downtime reduction).",
    ],
    stack: ["Metasploit", "Nmap", "Wireshark", "Snort", "Suricata", "OpenSSL"],
  },
  {
    company: "Wokkman ICT and Digital Machines",
    title: "Software Engineer",
    start: "2018-01",
    end: "2020-12",
    bullets: [
      "Developed a custom anti-virus that strengthened endpoint protection by 75% across organizational digital assets.",
      "Led the design of an NFC-based data capture and transformation system that lifted collection accuracy 10% and accelerated downstream analytics.",
      "Built software testing frameworks across project delivery cycles to maintain release quality at scale; applied Agile to deliver two large projects under budget (20% cost reduction, 60% operational efficiency gain).",
    ],
    stack: ["C#", "Java", "Python", "NFC SDK"],
  },
  {
    company: "Nigerian National Petroleum Corporation (NNPC)",
    title: "Depot Administrative Analyst Intern",
    start: "2016-01",
    end: "2017-12",
    bullets: [
      "Built SQL data pipelines on 1M+ record datasets — 5% accuracy improvement, 20% faster processing — and forecasting models that informed pricing strategies, contributing to 15–25% gross-margin gains across marketing, product, and sales.",
    ],
    stack: ["SQL", "Forecasting"],
  },
];

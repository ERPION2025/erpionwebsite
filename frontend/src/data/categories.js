// Single source of truth for ERP module categories
export const CATEGORIES = [
  {
    id: "manufacturing",
    code: "MFG-01",
    name: "Manufacturing",
    accent: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.22)",
    tagline: "Forge throughput. Eliminate downtime.",
    description:
      "Master your shop floor with real-time MRP, BOM control, OEE telemetry and predictive maintenance — wired to every machine you run.",
    metrics: [
      { label: "OEE LIFT", value: "+27%" },
      { label: "DOWNTIME", value: "-41%" },
      { label: "WIP TURNS", value: "3.8x" },
    ],
    features: ["Production Planning", "MRP / BOM", "Shop Floor Control", "Quality & SPC", "Preventive Maintenance"],
    visual: "gears",
  },
  {
    id: "scm",
    code: "SCM-02",
    name: "Supply Chain",
    accent: "#34d399",
    glow: "rgba(52, 211, 153, 0.22)",
    tagline: "Sense demand. Move inventory like a fluid.",
    description:
      "End-to-end visibility from supplier to shelf — demand sensing, multi-echelon optimization and supplier collaboration in one console.",
    metrics: [
      { label: "STOCKOUTS", value: "-62%" },
      { label: "FORECAST ACC", value: "94.1%" },
      { label: "LEAD TIME", value: "-19d" },
    ],
    features: ["Demand Planning", "Supplier Collab", "Inventory Optimization", "Warehouse Mgmt", "Distribution"],
    visual: "network",
  },
  {
    id: "p2p",
    code: "P2P-03",
    name: "Procure-to-Pay",
    accent: "#fb923c",
    glow: "rgba(251, 146, 60, 0.22)",
    tagline: "Source faster. Pay smarter.",
    description:
      "Automate sourcing, PO, GRN and three-way match. Vendor portal + AP automation kills invoice exceptions before they happen.",
    metrics: [
      { label: "PO CYCLE", value: "-58%" },
      { label: "INVOICE AUTO", value: "92%" },
      { label: "EARLY-PAY", value: "1.2% ↑" },
    ],
    features: ["Sourcing & RFQ", "Purchase Orders", "GRN", "3-Way Match", "Vendor Portal"],
    visual: "pipeline",
  },
  {
    id: "accounts",
    code: "FIN-04",
    name: "Accounts & Finance",
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.22)",
    tagline: "Close in days, not weeks.",
    description:
      "Multi-entity GL, AP/AR, taxation engines and live cashflow dashboards. Audit-ready, every minute of every day.",
    metrics: [
      { label: "MONTH-CLOSE", value: "3.2d" },
      { label: "TAX RECON", value: "100%" },
      { label: "DSO", value: "-22d" },
    ],
    features: ["General Ledger", "AP / AR", "Tax & Compliance", "Multi-entity Consolidation", "Cashflow"],
    visual: "ledger",
  },
  {
    id: "hr",
    code: "HCM-05",
    name: "Human Resources",
    accent: "#ec4899",
    glow: "rgba(236, 72, 153, 0.22)",
    tagline: "Hire, grow, retain — at scale.",
    description:
      "Recruitment, onboarding, payroll, attendance and continuous performance — built for distributed, multi-country workforces.",
    metrics: [
      { label: "TIME-TO-HIRE", value: "-44%" },
      { label: "ATTRITION", value: "-18%" },
      { label: "PAYROLL ERRORS", value: "0.04%" },
    ],
    features: ["Recruitment", "Onboarding", "Payroll", "Performance", "Learning"],
    visual: "people",
  },
  {
    id: "logistics",
    code: "LOG-06",
    name: "Logistics",
    accent: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.22)",
    tagline: "Every mile, every minute, accounted for.",
    description:
      "Fleet, dispatch, route optimization and last-mile tracking. Live geofence telemetry feeds your control tower.",
    metrics: [
      { label: "ON-TIME", value: "98.4%" },
      { label: "FUEL", value: "-13%" },
      { label: "MILES/JOB", value: "-21%" },
    ],
    features: ["Fleet Mgmt", "Route Optimization", "Dispatch", "Last-Mile", "Live Tracking"],
    visual: "routes",
  },
  {
    id: "operations",
    code: "OPS-07",
    name: "Operations",
    accent: "#ef4444",
    glow: "rgba(239, 68, 68, 0.22)",
    tagline: "One command center. Every KPI.",
    description:
      "Operational control tower with exception alerts, SLA monitoring and project orchestration across every business unit.",
    metrics: [
      { label: "SLA HIT", value: "99.1%" },
      { label: "INCIDENTS", value: "-37%" },
      { label: "MTTR", value: "11m" },
    ],
    features: ["KPI Dashboards", "SLA Monitoring", "Project Mgmt", "Process Automation", "Alerts & Escalations"],
    visual: "console",
  },
  {
    id: "after-sales",
    code: "ASM-08",
    name: "After Sales / CRM",
    accent: "#fda4af",
    glow: "rgba(253, 164, 175, 0.22)",
    tagline: "Every ticket. Every return. Every renewal.",
    description:
      "Complete after-sales CRM — customer queries, order processing, returns/RMA, inventory adjustments, ticketing and renewals.",
    metrics: [
      { label: "TICKETS RESOLVED", value: "98%" },
      { label: "FIRST-CONTACT", value: "84%" },
      { label: "NPS", value: "+62" },
    ],
    features: ["Customer Queries", "Order Processing", "Returns / RMA", "Inventory Adjustments", "Ticket Mgmt", "Renewals"],
    visual: "people",
  },
];

export const getCategory = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];

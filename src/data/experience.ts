import type { Experience } from "@/src/types";

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "University of Science and Technology of Southern Philippines",
    role: "Computer Programmer II (Frontend Developer)",
    startDate: "2023-06",
    endDate: null,
    description:
      "Spearheading the development of responsive, accessible user interfaces and building scalable frontend solutions for enterprise applications.",
    responsibilities: [
      "Developed responsive, accessible user interfaces using React and Vue.js, ensuring seamless performance across desktop and mobile platforms",
      "Engineered a standardized, reusable React component library, accelerating team feature development cycles by 20%",
      "Reduced initial page load times by 30% by implementing code-splitting, lazy loading, and bundle optimization techniques",
      "Integrated RESTful APIs into Vue applications to enable real-time data updates and dynamic content rendering in production environments",
    ],
    achievements: [
      "Built a reusable React component library that improved team productivity by 20%",
      "Optimized application performance resulting in 30% reduction in initial page load times",
      "Developed accessible, responsive UIs supporting multiple platforms and browsers",
    ],
    technologies: ["React", "Vue.js", "TypeScript", "RESTful APIs", "Code Optimization", "HTML5", "CSS3"],
    location: "Cagayan de Oro, Philippines",
    type: "full-time",
  },
  {
    id: "exp-2",
    company: "Private Client",
    role: "Frontend / Full Stack Developer (Freelance)",
    startDate: "2026-03",
    endDate: "2026-08",
    description:
      "Architected and built responsive, user-friendly frontend interfaces for ERP and inventory management systems using modern web technologies.",
    responsibilities: [
      "Architected and built responsive, user-friendly frontend interfaces for ERP and inventory management systems using React, TypeScript, and Next.js",
      "Developed modular, role-based access control (RBAC) views and multi-step business workflows",
      "Integrated frontend components with Supabase (PostgreSQL, authentication, storage, and real-time APIs) to ensure reliable CRUD operations",
      "Collaborated directly with remote stakeholders to gather UI requirements, iterate on feedback, and optimize application responsiveness",
    ],
    achievements: [
      "Successfully delivered ERP system frontend with RBAC implementation",
      "Integrated complex backend APIs with real-time data synchronization",
      "Collaborated effectively with remote stakeholders to deliver responsive applications",
    ],
    technologies: ["React", "TypeScript", "Next.js", "Supabase", "PostgreSQL", "Authentication", "Real-time APIs"],
    location: "Remote",
    type: "freelance",
  },
  {
    id: "exp-3",
    company: "Innovative Packaging Industry Corporation",
    role: "Logistics Supervisor",
    startDate: "2021-07",
    endDate: "2023-06",
    description:
      "Supervised logistics operations and leveraged data analysis to improve operational efficiency and decision-making processes.",
    responsibilities: [
      "Built automated weekly operational dashboards using advanced Excel (PivotTables, VLOOKUP) to improve management decision-making",
      "Supervised and trained a team of logistics staff, driving a 15% increase in operational accuracy",
      "Maintained zero inventory variance across all logistics operations",
    ],
    achievements: [
      "Increased operational accuracy by 15% through team supervision and training",
      "Maintained zero inventory variance across all logistics operations",
      "Created automated dashboards that improved management visibility and decision-making",
    ],
    technologies: ["Microsoft Excel", "Data Analysis", "PivotTables", "VLOOKUP", "Process Optimization"],
    location: "Cagayan de Oro, Philippines",
    type: "full-time",
  },
  {
    id: "exp-4",
    company: "M3R Prime Corporation",
    role: "IT Developer",
    startDate: "2019-07",
    endDate: "2021-07",
    description:
      "Developed internal tools and maintained software systems to ensure high operational uptime and efficiency.",
    responsibilities: [
      "Automated manual reporting workflows by developing internal tools using VBA, significantly reducing repetitive administrative tasks",
      "Maintained internal software systems, executed system upgrades, and resolved user technical issues",
      "Ensured high operational uptime through proactive system maintenance and support",
    ],
    achievements: [
      "Automated manual reporting workflows using VBA, reducing administrative workload",
      "Maintained high system uptime through effective maintenance and troubleshooting",
      "Provided technical support and resolved user issues promptly",
    ],
    technologies: ["VBA", "Microsoft Office", "System Administration", "Technical Support"],
    location: "Cagayan de Oro, Philippines",
    type: "full-time",
  },
];

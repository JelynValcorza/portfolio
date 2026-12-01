import type { Project } from "@/src/types";

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "Personal Portfolio",
    description: "A modern, responsive portfolio website built with Next.js, Tailwind CSS, and Framer Motion.",
    longDescription:
      "A fully responsive personal portfolio website showcasing my work, skills, and experience. Built with Next.js, React 19, TypeScript, Tailwind CSS v4, and Framer Motion for smooth animations. Features dark mode, SEO optimization, and a contact form with validation.",
    image: "/projects/placeholder.svg",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/jelynvalcorza/portfolio",
    demo: "https://jelynvalcorza.dev",
    features: [
      "Responsive design across all devices",
      "Dark mode with system preference detection",
      "Smooth scroll animations with Framer Motion",
      "SEO optimized with metadata and Open Graph",
      "Contact form with React Hook Form + Zod validation",
    ],
    category: "Web Development",
    year: 2026,
  },
  {
    id: "edusync-erp",
    title: "EduSync ERP",
    description: "An enterprise resource planning web application for managing academic and administrative operations.",
    longDescription:
      "A modern, modular ERP platform built with React and Next.js to streamline institutional workflows, inventory, and administrative data management. Engineered with reusable UI components, role-based access control (RBAC), and responsive layouts for seamless desktop and mobile usage.",
    image: "/projects/placeholder.svg",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    github: "https://github.com/jelynvalcorza/edusync-erp", // Update or remove if private
    demo: "https://edusync-demo.vercel.app", // Update or remove if internal
    features: [
      "Modular ERP dashboards for real-time operational oversight",
      "Role-based access control (RBAC) and secure user workflows",
      "Reusable component architecture for fast feature scaling",
      "Optimized page load performance with code-splitting and lazy loading",
      "Responsive interface across desktop and mobile viewports",
    ],
    category: "Enterprise",
    year: 2026,
  },
  {
    id: "evitepro",
    title: "EvitePro - Event Management",
    description: "A fast, interactive event management and digital invitation platform built with Vue.js and Vite.",
    longDescription:
      "A comprehensive event management application designed to simplify event setup, digital invitations, and attendee tracking. Built with Vue.js and Vite for rapid frontend performance, dynamic state updates, and intuitive guest list management.",
    image: "/projects/placeholder.svg",
    technologies: ["Vue.js", "Vite", "JavaScript", "REST API", "CSS3"],
    github: "https://github.com/jelynvalcorza/evitepro", // Update or remove if private
    demo: "https://evitepro-demo.vercel.app", // Update or remove if internal
    features: [
      "Streamlined event creation and digital invitation management",
      "Real-time RSVP status tracking and guest list filtering",
      "Dynamic event dashboard with attendee analytics",
      "Fast build and runtime performance powered by Vite",
      "Mobile-first responsive design for attendees and organizers",
    ],
    category: "Web Application",
    year: 2025,
  },
  {
    id: "optimum-hr-events",
    title: "OptimumHR - Events & Attendance Module",
    description: "An HR module for scheduling company events, managing calendars, and tracking employee attendance.",
    longDescription:
      "A dedicated frontend module integrated into the OptimumHR system, built with Vue.js and Vite. Enables HR administrators to create and manage organizational events, visualize schedules via an interactive calendar, and monitor real-time employee attendance logs.",
    image: "/projects/placeholder.svg",
    technologies: ["Vue.js", "Vite", "JavaScript", "REST API", "HTML5", "CSS3"],
    github: "https://github.com/jelynvalcorza/optimum-hr", // Update or remove if private
    features: [
      "Interactive event calendar for company-wide scheduling",
      "Event creation and management workflows for HR admins",
      "Searchable and filterable employee attendance tracking",
      "Real-time API integration for live attendance status updates",
      "Clean, accessible UI tailored for daily HR operations",
    ],
    category: "Enterprise",
    year: 2024,
  },
  {
    id: "eds-system",
    title: "EDS - Electronic Data System",
    description: "A full-stack desktop application built with VBA for plantation process records, requests, and automated reporting.",
    longDescription:
      "An end-to-end desktop data management solution engineered with VBA to digitize agricultural and plantation operations. Centralizes daily field process records, streamlines internal request approvals, and automates complex operational reporting to eliminate manual paperwork and data variance.",
    image: "/projects/placeholder.svg",
    technologies: ["VBA", "Excel", "Relational Database", "Desktop UI", "Workflow Automation"],
    features: [
      "Centralized digital logging for plantation processes and field data",
      "Automated generation of management and operational summary reports",
      "Structured request submission and approval tracking workflows",
      "Built-in data validation to minimize entry errors and variance",
      "Custom desktop user forms for intuitive data entry by staff",
    ],
    category: "Desktop & Automation",
    year: 2021,
  },
];
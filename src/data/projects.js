import heroImage from "../assets/hero.png";
import aichatcore from "../assets/project-documents/aichatcore.png";
import airport from "../assets/project-documents/airport.png";
import subkeep from "../assets/project-documents/subkeep.png";
import blog from "../assets/project-documents/blog.png";
import paypal from "../assets/project-documents/paypal.png";
import vektravite from "../assets/project-documents/vektravite.jpg";
import taskflowapi from "../assets/project-documents/taskflowapi.jpg";
import mailapp from "../assets/project-documents/mailapp.jpg";
import nourishtrack from "../assets/project-documents/nourishtrack.jpg";
import selfbookapi from "../assets/project-documents/selfbook.jpg";
import shopgrid from "../assets/project-documents/shopgrid.jpg";
import tatlisöz from "../assets/project-documents/tatlısöz.jpg";
import javabank from "../assets/project-documents/javabank.jpg";
import minicatalog from "../assets/project-documents/minicatalog.jpg";

export const completedProjects = [
  {
    title: "PayPal Revenue Intelligence",
    type: "B2B Fintech SaaS Platform / AI Analytics",
    image: paypal,
    description: `A B2B fintech SaaS platform combining PayPal revenue recovery and multi-provider AI cost intelligence with vector-based analytics, built for the PayPal AI Hackathon.`,
    githubUrl: "https://github.com/bugradaryal/paypal-revenue-intelligence",
    languages: [".NET Core", "Entity Framework Core", "PostgreSQL", "pgvector", "OpenAI API", "Gemini API", "xUnit", "Docker"],
    date: "November 2026",
    dateTime: "2026-11",
  },
  {
    title: "SkyAirport API",
    type: "Heavy Airport API / ERP",
    image: airport,
    description: `An API for airport and flight-related application data. Built to provide a structured backend for travel workflows.`,
    githubUrl: "https://github.com/bugradaryal/SkyAirportAPI",
    languages: [".NET Core", "Docker", "PostgreSQL", "Redis", "Elasticsearch"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "AIChatCore",
    type: "AI Chat Platform",
    image: aichatcore,
    description: `A foundation for building AI-powered chat experiences. Structured to keep conversations and integrations easy to extend.`,
    githubUrl: "https://github.com/bugradaryal/AIChatCore",
    languages: [".NET Core", "Docker", "Next.js", "JavaScript", "CSS", "HTML", "PostgreSQL", "Elasticsearch", "OpenAI API"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "Blogostra",
    type: "FullStack Blog Application / CMS",
    image: blog,
    description: `A full-stack blog platform pairing a responsive React interface for clear reading with a .NET Core backend API for content management.`,
    githubUrl: "https://github.com/bugradaryal/Blogostra",
    languages: ["React.js", "JavaScript", ".NET Core", "MSSQL", "CSS", "HTML"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    "title": "VaultCore API",
    "type": "Heavy REST API / Banking & Ledger",
    "image": javabank,
    "description": `A banking REST API for account management, wire/EFT transfers, and double-entry ledger tracking, built with idempotency, Kafka Outbox events, and JWT security.`,
    "githubUrl": "https://github.com/bugradaryal/JavaBank",
    "languages": ["Java", "Spring Security", "JWT", "Kafka", "Flyway", "JUnit 5"],
    "date": "August 2026",
    "dateTime": "2026-08"
  },
  {
    "title": "PocketShelf",
    "type": "Mobile Catalog App",
    "image": minicatalog,
    "description": `A Flutter mobile catalog application featuring product discovery, detailed item views, and shopping cart management with a clean, mobile-first UI.`,
    "githubUrl": "https://github.com/bugradaryal/minikatalog",
    "languages": ["Flutter", "Dart", "REST API"],
    "date": "November 2026",
    "dateTime": "2026-11"
  },
  {
    title: "SubKeep Native",
    type: "Subscription Tracker",
    image: subkeep,
    description: `A native application for keeping subscriptions organized and visible. Built to make recurring expenses easier to track.`,
    githubUrl: "https://github.com/bugradaryal/SubKeep-Native",
    languages: ["React Native", "TypeScript", "CSS", "Kotlin", "JavaScript"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "Vektra Vite",
    type: "Web Application",
    image: vektravite,
    description: `A modern web interface built with a fast Vite development workflow. Focused on a responsive and lightweight user experience.`,
    githubUrl: "https://github.com/bugradaryal/Vektra-Vite",
    languages: ["Vite.js", "JavaScript", "HTML", "CSS"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "Taskflow API",
    type: "Task Management API",
    image: taskflowapi,
    description: `A backend API for organizing tasks and workflow operations. Designed with a clear foundation for future integrations.`,
    githubUrl: "https://github.com/bugradaryal/Taskflow-API",
    languages: ["Java", "Docker", "PostgreSQL"],
    date: "July 2026",
    dateTime: "2026-07",
  },
  {
    title: "XyzMail-Desktop",
    type: "Desktop Mail Application",
    image: mailapp,
    description: `A desktop email application built around core mail workflows. It focuses on practical messaging features and a straightforward interface.`,
    githubUrl: "https://github.com/bugradaryal/CSharpMailApplication",
    languages: ["C#", "MYSQL"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "NourishTrack",
    type: "Nutrition Tracking Application",
    image: nourishtrack,
    description: `An application for tracking nutrition-related habits and information. Created to make personal health data easier to follow.`,
    githubUrl: "https://github.com/bugradaryal/NourishTrack",
    languages: [".NET Core", "HTML", "CSS", "JavaScript", "MSSQL"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "SelfBook API",
    type: "Book Management API",
    image: selfbookapi,
    description: `An API for organizing books and personal reading data. It provides a backend foundation for a self-managed library.`,
    githubUrl: "https://github.com/bugradaryal/SelfBook_API",
    languages: [".NET Core", "MSSQL"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "ShopGrid",
    type: "E-Commerce Website",
    image: shopgrid,
    description: `A web storefront for browsing products and exploring an online shopping flow. Built as a foundation for e-commerce experiences.`,
    githubUrl: "https://github.com/bugradaryal/E-Commerce-Site",
    languages: [".NET CORE MVC", "HTML", "CSS", "JavaScript", "MSSQL"],
    date: "August 2026",
    dateTime: "2026-08",
  },
  {
    title: "TatliSozluk",
    type: "Dictionary Platform",
    image: tatlisöz,
    description: `A collaborative dictionary platform for collecting and discovering definitions. Created with a focus on accessible content and community interaction.`,
    githubUrl: "https://github.com/TatliSozluk/TatliSozluk",
    languages: [".NET", "HTML", "CSS", "JavaScript", "MSSQL"],
    date: "August 2026",
    dateTime: "2026-08",
  },
];

export const queuedProjects = [  
  {
    title: "Dialysis Monitoring App",
    type: "Mobile - Android",
    description: `Not Started yet, but will be a mobile app for monitoring dialysis patients. Designed to provide real-time updates and alerts.`,
    githubUrl: "None",
    languages: ["Native", "SQLite"],
  },
  {
    title: "Game Development Project",
    type: "Mobile - Android",
    description: `Not Started...`,
    githubUrl: "None",
    languages: ["Unity", "C#"],
  },
  {
    title: "AI Image Generation Tool",
    type: "Web Application - FullStack",
    description: `Full-stack AI image generation web app in progress, designed around prompt workflows, style presets, image history, and async generation status tracking.`,
    githubUrl: "None",
    languages: [".NET Core", "Next.js", "TypeScript", "PostgreSQL"],
  }
];

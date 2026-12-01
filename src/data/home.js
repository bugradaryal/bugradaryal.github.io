import heroImage from "../assets/hero.png";
import graduationImage from "../assets/project-documents/graduation-certificate.png";
import ismek from "../assets/project-documents/ismek.jpg";
import cleancode from "../assets/project-documents/cleancode.jpg";
import reactcourse from "../assets/project-documents/react-course.jpg";
import aichatcore from "../assets/project-documents/aichatcore.png";
import airport from "../assets/project-documents/airport.png";
import subkeep from "../assets/project-documents/subkeep.png";
import blog from "../assets/project-documents/blog.png";
import sqlcourse from "../assets/project-documents/sql-course.jpg";
import paypal from "../assets/project-documents/paypal.png";
import softwarePersonaCert from "../assets/project-documents/tnc-certificate.pdf";
import tncRecommendationLetter from "../assets/project-documents/tnc-ref.pdf";

// Skills bölümünde dolu zeminli gösterilecek ana stack
export const PRIMARY_SKILLS = [
  "C#",
  "ASP.NET Core",
  "EntityFramework Core",
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "MSSQL",
  "PostgreSQL",
  "Git",
  "Docker",
  "Azure",
];


export const SKILLS = [
  { label: "Backend", items: ["C#", "ASP.NET Core", "Java", "EntityFramework Core", "Spring Boot", "Spring Web"] },
  { label: "Frontend", items: ["React.js", "Next.js", "Angular.js", "JavaScript", "TypeScript", "HTML", "CSS"] },
  { label: "Databases", items: ["MSSQL", "MySQL", "PostgreSQL", "SQLite"] },
  { label: "DevOps & Tools", items: ["Git", "Docker", "Elasticsearch", "Redis", "Azure"] },
  { label: "Libraries", items: ["AutoMapper", "FluentValidation", "JWT", "ASP.NET Identity", "Hangfire", "MailKit", "MediatR", "Serilog", "SignalR", "Hibernate"] },
];

export const EDUCATION = [
  {
    type: "Degree",
    title: "Bilecik Şeyh Edebali University",
    subtitle: "Computer Engineering · GPA 3.0/4.0 · Graduated 2025",
    initials: "BŞ",
    highlight: true,
    documents: [ { label: "Transcript", src: graduationImage } ],
  },
  {
    type: "Certification",
    title: "TNC Group — Software Persona",
    subtitle: "Software Development Program · ISO 29993:2017 Certified · Nov 2026",
    initials: "SP",
    highlight: false,
    documents: [
      { label: "Certificate", src: softwarePersonaCert },
      { label: "Recommendation Letter", src: tncRecommendationLetter },
    ],
  },
];
 
export const COMPETITIONS_AND_COMMUNITY = [
  {
    category: "Hackathon",
    title: "PayPal AI Hackathon",
    description: "Built PayPal Revenue Intelligence (PRI), an AI-powered fintech platform focused on revenue recovery and AI cost intelligence, during an intense five-day sprint.",
    metric: "Ranking: announced soon",
    date: "NOV 2026",
    href: "https://devpost.com/software/pri-paypal-revenue-intelligence?ref_content=user-portfolio&ref_feature=in_progress",
    actionLabel: "View on hackathon",
  },
  {
    category: "Google Developer Group",
    title: "GDG Istanbul",
    description: "Member of a developer community centered on software engineering, participating as an attendee in technical talks on AI, cloud, web, mobile, and backend development at DevFest Istanbul.",
    date: "OCT 2025 - Present",
    status: "Joined",
  },
];

// Sertifikalar ve kurslar. Yeni kayıt eklemek için sadece bir satır yaz.
// Devam eden için: status: "In progress" ekle, bitince sil.
export const CERTIFICATES = [
  { type: "Course - Completed", highlight: true, title: "HTML & CSS Fundamentals", subtitle: "İSB İSMEK", initials: "İS", documents: [{ label: "Certificate", src: ismek }] },
  { type: "Certificate - Ongoing", title: "Azure Fundamentals", subtitle: "Microsoft", initials: "MS", documents: [] },
  { type: "Certificate", title: "Clean Code", subtitle: "Udemy", initials: "UD", documents: [{ label: "Certificate", src: cleancode }] },
  { type: "Certificate", title: "SQL for Data Analysis", subtitle: "Udemy", initials: "UD", documents: [{ label: "Certificate", src: sqlcourse }] },
  { type: "Certificate", title: "React & Context API from Scratch", subtitle: "Udemy", initials: "UD", documents: [{ label: "Certificate", src: reactcourse }] },
];

export const selectedProjects = [
  {
    title: "PayPal Revenue Intelligence",
    type: "B2B FINTECH SAAS PLATFORM / AI ANALYTICS",
    image: paypal,
    description: `A B2B fintech SaaS platform combining PayPal revenue recovery and multi-provider AI cost intelligence with vector-based analytics, built for the PayPal AI Hackathon.`,
    languages: [".NET Core", "Entity Framework Core", "PostgreSQL", "pgvector", "OpenAI API", "Gemini API", "xUnit", "Docker"],
  },
  {
    title: "SkyAirport API",
    type: "Heavy Airport API / ERP",
    image: airport,
    description: `An API for airport and flight-related application data. Built to provide a structured backend for travel workflows.`,
    languages: [".NET Core", "Docker", "PostgreSQL", "Redis", "Elasticsearch"],
  },
  {
    title: "AIChatCore",
    type: "AI Chat Platform",
    image: aichatcore,
    description: `A foundation for building AI-powered chat experiences. Structured to keep conversations and integrations easy to extend.`,
    languages: [".NET Core", "Docker", "Next.js", "JavaScript", "CSS", "HTML", "PostgreSQL", "Elasticsearch", "OpenAI API"],
  },
  {
    title: "Blogostra",
    type: "FullStack Blog Application / CMS",
    image: blog,
    description: `A full-stack blog platform pairing a responsive React interface for clear reading with a .NET Core backend API for content management.`,
    languages: ["React.js", "JavaScript", ".NET Core", "MSSQL", "CSS", "HTML"],
  }
];
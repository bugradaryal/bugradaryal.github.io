export const EXPERIENCE = [
  {
    status: "active",
    role: "Independent Project — Full-Stack Developer",
    org: "ANKA · Global Community & Statistics Platform",
    period: "11/2026 → Present",
    project: "www.ankaclan.com.tr",
    points: [
      "Developed a web platform for an international community with 200+ active Discord members, ranked top 80 globally in its field.",
      "Designed a modern interface that brings community members, events, and performance statistics together in a single platform.",
      "Implemented automated data integration from external sources, dynamic ranking systems, interactive charts, and comparative statistics dashboards with a responsive user interface.",
    ],
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    status: "completed",
    role: "Software Developer — Intern",
    org: "TNC Group",
    period: "10/2026 → 11/2026",
    project: "CPD Software Persona Professional Development Program",
    points: [
      "Completed the 60-hour CPD Software Persona Professional Development Program organized by TNC Group, covering software development and career planning.",
      "Gained hands-on experience in backend development, web development with React.js, mobile application development with Flutter, and database technologies; also explored AI-powered product development.",
      "Applied the technical knowledge and skills acquired during the program to develop the PayPal Hackathon project, focused on helping businesses optimize revenue and reduce costs.",
    ],
    tags: ["Node.js", "React.js", "MSSQL", "Flutter"],
  },
  {
    status: "completed",
    role: "Full-Stack Developer — Intern",
    org: "Heweso Web Tasarım",
    period: "04/2025 → 05/2025",
    project: "Airline Management ERP System & Türk Böbrek Vakfı",
    points: [
      "Built an airline management REST API with N-Tier architecture and MediatR-based CQRS (13 controllers, 80+ endpoints). Eliminated repetitive CRUD and mapping code across 8+ entities with a generic CQRS layer and custom mapper; implemented airport, airline, flight, ticket/seat reservation, and aircraft maintenance management, including business rules such as baggage capacity validation.",
      "Implemented JWT authentication with refresh tokens, role-based authorization, and account suspension using ASP.NET Identity, alongside API key middleware, rate limiting, and centralized exception handling.",
      "Developed automatic logging using middleware and a [LogAction] attribute; integrated Serilog to send logs to PostgreSQL and Elasticsearch for analysis in Kibana. Automated TCMB exchange-rate XML retrieval with a Hangfire recurring job, cached results in Redis for ticket pricing, and configured all services via Docker Compose.",
      "Managed news, blog, and e-newsletter content for Türk Böbrek Vakfı (tbv.com.tr); created new pages for articles and publications, customized page layouts and visual templates, and improved content placement and overall visual consistency.",
    ],
    tags: ["ASP.NET Core", "PostgreSQL", "Docker", "Redis", "Elasticsearch", "MediatR", "Serilog", "Hangfire"],
  },
  {
    status: "completed",
    role: "Full-Stack Developer — Intern",
    org: "Pinsoft · IT Solutions and Consulting",
    period: "12/2024 → 01/2025",
    project: "Blogostra — Full-Stack Blog Platform",
    points: [
      "Developed a layered REST API using OOP; applied the CQRS pattern with MediatR, organizing business logic into command and query handlers.",
      "Worked on Identity- and JWT-based authentication processes; implemented a Refresh Token mechanism featuring SHA-256 hashing, token rotation, and reuse protection, alongside centralized exception handling and Serilog logging.",
      "Contributed to the development of a 14-page web interface using React and TypeScript; worked on responsive UI design with Tailwind CSS and shadcn/ui, server-state management with TanStack Query, page-level SEO with react-helmet-async, automatic sitemap.xml/robots.txt generation, and Google Analytics 4 (GA4) integration.",
      "Participated in containerizing the application with Docker and preparing SQL integration tests using xUnit, WebApplicationFactory, and Testcontainers.",
    ],
    tags: ["ASP.NET Core", "SQL Server", "MediatR", "React.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Docker"],
  }
];
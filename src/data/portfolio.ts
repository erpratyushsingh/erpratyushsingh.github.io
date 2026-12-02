export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  linkedInUrl: string;
  githubUrl: string;
  yearsExperience: string;
  education: string;
  certifications: string[];
  recognition: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ProjectItem {
  name: string;
  type: string;
  description: string;
  contributions: string[];
  technologies: string[];
}

export const profile: Profile = {
  name: "Pratyush Singh",
  role: "Technical Lead",
  headline: "Full Stack .NET & Azure AI | React | Microservices | Generative AI",
  summary:
    "I design and deliver enterprise applications with .NET, React, Azure, microservices, and event-driven architecture. With 8+ years across healthcare, telecom, manufacturing, and digital transformation, I build scalable distributed systems and lead modernization. My current focus is exploring Generative AI with Microsoft Copilot, Azure OpenAI, AI agents, and RAG.",
  location: "Bengaluru, Karnataka, India",
  email: "erpratyushsingh08@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/pratzz/",
  githubUrl: "https://github.com/erpratyushsingh",
  yearsExperience: "8+",
  education: "B.E. in Information Technology - UIET, Panjab University",
  certifications: [
    "EF Standardized English Test: Quick English Check (B1/B2)",
    "Data Science Hands-On with Open Source Tools",
    "Problem Solving (Basic)",
    "Infosys Campus Connect",
    "Basic Commands in Linux Shell",
  ],
  recognition: ["L&T Technology Services Scholarship"],
};

export const experience: ExperienceItem[] = [
  {
    role: "Technical Lead",
    company: "KPMG India",
    period: "May 2026 - Present",
    location: "Bengaluru, Karnataka, India",
    highlights: [],
  },
  {
    role: "Senior Software Engineer",
    company: "Meritech Co., Ltd.",
    period: "April 2022 - April 2026",
    location: "Sahibzada Ajit Singh Nagar, Punjab, India",
    highlights: [
      "Led modernization of the Centra-SD platform, decomposing a monolith into .NET microservices on Microsoft Azure.",
      "Designed event-driven data flows with Kafka and Azure Service Bus, and built high-throughput telemetry pipelines with Azure Event Hubs and MQTT.",
      "Developed cloud-native services with ASP.NET Core, Azure Functions, and Worker Services; containerized and orchestrated workloads with AKS.",
      "Integrated Azure Key Vault for secure secret management and received a Certificate of Appreciation for cloud modernization and platform engineering.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Meritech Co., Ltd.",
    period: "December 2019 - March 2022",
    location: "Sahibzada Ajit Singh Nagar, Punjab, India",
    highlights: [
      "Developed full-stack features with .NET Core, C#, AngularJS, and React for Centra-SD, a mobile network quality monitoring platform.",
      "Built REST APIs for telemetry aggregation, device management, and analytics, and delivered network performance visualization features.",
      "Introduced micro-frontend architecture, optimized SQL Server and PostgreSQL workloads, and used AWS S3 for network monitoring data.",
    ],
  },
  {
    role: "Software Engineer",
    company: "PatientBond",
    period: "July 2018 - November 2019",
    location: "Sahibzada Ajit Singh Nagar, Punjab, India",
    highlights: [
      "Delivered features across vFormity Moving, vFormity Sport, and the PB Integrated Dashboard for patient engagement, communication, analytics, and workflow automation.",
      "Built ASP.NET MVC and C# applications, REST and SOAP integrations, and responsive interfaces with HTML, CSS, Bootstrap, and jQuery.",
      "Improved SQL Server queries and stored procedures, and supported requirements analysis, testing, troubleshooting, and production releases with product, architecture, and QA teams.",
    ],
  },
  {
    role: "Research and Development Intern",
    company: "Quark Software Inc.",
    period: "January 2018 - June 2018",
    location: "Sahibzada Ajit Singh Nagar, Punjab, India",
    highlights: [
      "Contributed features to Quark XML Author, an enterprise tool for creating structured XML documentation.",
      "Built .NET and WPF functionality and XML/XSLT publishing workflows, including importing web content into structured documents.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "AngularJS",
      "JavaScript",
      "HTML5",
      "CSS",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    title: "Backend and APIs",
    skills: [
      ".NET 8",
      "C#",
      "ASP.NET Core",
      "ASP.NET MVC",
      "REST",
      "GraphQL",
      "SOAP",
      "Entity Framework",
      "LINQ",
    ],
  },
  {
    title: "Cloud and DevOps",
    skills: [
      "Microsoft Azure",
      "Azure Functions",
      "Azure Kubernetes Service",
      "Azure Event Hubs",
      "Azure Service Bus",
      "Azure Key Vault",
      "AWS S3",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    title: "Data",
    skills: [
      "PostgreSQL",
      "SQL Server",
      "Cosmos DB",
      "Database Design",
      "Query Optimization",
      "SQL",
    ],
  },
  {
    title: "Architecture and Messaging",
    skills: [
      "Microservices",
      "Distributed Systems",
      "Event-Driven Architecture",
      "Apache Kafka",
      "MQTT",
      "System Design",
      "Cloud-Native Architecture",
    ],
  },
  {
    title: "Generative AI",
    skills: [
      "Microsoft Copilot",
      "Azure OpenAI",
      "Prompt Engineering",
      "AI Agents",
      "Retrieval-Augmented Generation (RAG)",
    ],
  },
  {
    title: "Engineering",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Agile / Scrum",
      "Technical Leadership",
      "Mentoring",
      "Performance Tuning",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    name: "Centra-SD",
    type: "Telecom · Network quality monitoring",
    description:
      "An enterprise mobile network quality platform for monitoring performance, managing distributed test devices, and analyzing network telemetry.",
    contributions: [
      "Helped modernize the monolith into cloud-native .NET microservices.",
      "Built event-driven ingestion and real-time device workflows for telecom and IoT data.",
    ],
    technologies: [
      ".NET",
      "Azure",
      "React",
      "Kafka",
      "Event Hubs",
      "MQTT",
      "PostgreSQL",
    ],
  },
  {
    name: "PatientBond platforms",
    type: "Healthcare · Digital engagement",
    description:
      "Enterprise healthcare applications supporting patient engagement, digital communication, analytics, and workflow automation.",
    contributions: [
      "Delivered features across vFormity Moving, vFormity Sport, and the PB Integrated Dashboard.",
      "Built application interfaces, service integrations, and SQL Server data operations.",
    ],
    technologies: [
      "ASP.NET MVC",
      "C#",
      "REST",
      "SOAP",
      "SQL Server",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    name: "Quark XML Author",
    type: "Enterprise content · XML publishing",
    description:
      "A desktop authoring platform used to create structured XML documentation and support enterprise publishing workflows.",
    contributions: [
      "Developed .NET and WPF product features and XML transformation workflows.",
      "Added web-content import and conversion into structured XML documents.",
    ],
    technologies: [".NET", "WPF", "XML", "XSLT"],
  },
];

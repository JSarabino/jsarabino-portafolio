import portrait from "@/assets/juan-camilo-sarabino.jpg.asset.json";

export const profile = {
  name: "Juan Camilo Sarabino Alegría",
  title: "Software Developer",
  photo: { url: portrait.url, alt: "Fotografía de Juan Camilo Sarabino Alegría" },
  location: "Popayán, Colombia",
  summary:
    "Diseño y desarrollo soluciones de software con énfasis en backend, arquitectura de software e inteligencia artificial aplicada. Mi experiencia en proyectos integra microservicios, comunicación asíncrona, orquestación de servicios y sistemas basados en RAG y agentes inteligentes para resolver problemas reales.",
  heroSummary:
    "Diseño y desarrollo soluciones de software con énfasis en backend, arquitectura de software e inteligencia artificial aplicada. Mi experiencia en proyectos integra microservicios, comunicación asíncrona, orquestación de servicios, sistemas basados en RAG y agentes inteligentes para resolver problemas reales.",
  emails: ["jsarabino.dev@gmail.com", "jsarabino@unicauca.edu.co"],
  github: "https://github.com/JSarabino",
  githubPortfolio: "https://github.com/JSarabino/jsarabino-portafolio",
  deployedSite: "https://jsarabino-portafolio.vercel.app/",
  linkedin: "https://www.linkedin.com/in/jsarabino",
  cv: "/CV_Juan_Camilo_Sarabino_Alegria.pdf",
  heroTech: ["Java", "Spring Boot", "Python", "FastAPI", "RabbitMQ", "Docker", "LangChain"],
  availability: {
    label: "Abierto a oportunidades laborales",
    modes: "Remoto y presencial",
    onsiteCities: "Popayán, Cali y Bogotá",
  },
  experience: [
    {
      role: "Desarrollador Fullstack — AgroMercado",
      org: "Universidad del Cauca",
      date: "Julio 2025 — Diciembre 2025",
      description:
        "Desarrollo de plataforma fullstack basada en microservicios para conectar productores locales con compradores urbanos en Popayán.",
      points: [
        "Diseño del microservicio Accounts aplicando DDD, CQRS, Outbox y comunicación asíncrona con RabbitMQ.",
        "Implementación con Spring Boot, React, Docker, PostgreSQL, MongoDB y JWT.",
        "Modelado de dominio, diagramas C4 y documentación técnica con stakeholders.",
      ],
      repo: "https://github.com/JSarabino/AgroMercado",
    },
    {
      role: "Desarrollador Fullstack — Sistema Autoevaluación Docente",
      org: "Universidad del Cauca",
      date: "Julio 2023 — Diciembre 2023",
      description:
        "Sistema web para gestionar la autoevaluación docente del programa de Ingeniería de Sistemas.",
      points: [
        "Frontend en Angular 17 con Angular Material y diseño responsive.",
        "Backend en Node.js, Express, TypeScript, Sequelize y JWT.",
        "Pruebas unitarias con Karma y Jasmine, documentación técnica para mantenimiento.",
      ],
      repo: "https://github.com/JSarabino/Sistema-autoevaluacion-docente",
    },
  ],
  skillGroups: {
    "Uso en proyectos principales": {
      Backend: ["Java", "Spring Boot", "Spring Data JPA", "Node.js", "Express.js", "TypeScript", "APIs REST", "JWT"],
      Frontend: ["React", "Angular", "TypeScript", "HTML", "CSS", "TailwindCSS", "Angular Material"],
      "Bases de datos": ["PostgreSQL", "MySQL", "MongoDB", "Sequelize ORM"],
      "Arquitectura y prácticas": [
        "Microservicios", "Arquitectura Hexagonal", "DDD", "CQRS",
        "Outbox", "Diagramas C4", "Metodologías ágiles", "Pruebas unitarias",
      ],
      Herramientas: ["Git", "GitHub", "Docker", "Postman", "Figma", "Jira"],
      General: ["Bootstrap", "RabbitMQ", "SSR / SEO básico", "Documentación técnica"],
    },
  },
  workStyle: [
    "Trabajo colaborativo con stakeholders.",
    "Comunicación clara de avances y decisiones técnicas.",
    "Documentación técnica para facilitar mantenimiento.",
    "Adaptabilidad para trabajar en frontend, backend y arquitectura.",
  ],
  learning: [
    "Oracle Next Education — ONE AI FOR TECH",
    "Oracle Cloud Infrastructure",
    "Inteligencia de Datos y RAG Avanzado",
    "Ingeniería de Agentes y Automatización con IA",
    "Desarrollo y Orquestación con IA Generativa",
  ],
  education: {
    program: "Ingeniería de Sistemas",
    school: "Universidad del Cauca",
    place: "Popayán, Colombia",
    status: "Tesista",
  },
  certifications: [
    "CCNA: Introduction to Networks",
    "Arquitectura con Google Kubernetes Engine",
    "Scrum Fundamentals Certified (SFC™)",
  ],
  languages: [{ name: "Inglés", level: "B1" }],
};

export type Profile = typeof profile;

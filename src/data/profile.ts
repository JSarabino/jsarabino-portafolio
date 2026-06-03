export const profile = {
  name: "Juan Camilo Sarabino Alegría",
  title: "Software Developer | Fullstack Developer",
  location: "Popayán, Colombia",
  summary:
    "Tesista de Ingeniería de Sistemas en la Universidad del Cauca, con experiencia en desarrollo fullstack, arquitecturas basadas en microservicios, APIs REST, autenticación JWT y metodologías ágiles.",
  emails: ["jsarabino@unicauca.edu.co", "juank3039@gmail.com"],
  github: "https://github.com/JSarabino",
  linkedin: "https://www.linkedin.com/in/jsarabino",
  cv: "/CV_Juan_Camilo_Sarabino_Alegria.pdf",
  heroTech: [
    "Java", "Spring Boot", "Angular", "React", "Docker",
    "PostgreSQL", "MongoDB", "RabbitMQ", "TypeScript",
  ],
  focus: [
    "Microservicios", "Arquitectura hexagonal", "Domain-Driven Design",
    "APIs REST", "React / Angular", "Spring Boot", "Docker",
  ],
  experience: [
    {
      role: "Desarrollador Fullstack — AgroMercado",
      org: "Universidad del Cauca",
      date: "Julio 2025 — Presente",
      description:
        "Desarrollo frontend y backend de una plataforma para conectar productores locales con compradores urbanos de la ciudad de Popayán, soportada en una arquitectura distribuida basada en microservicios.",
      points: [
        "Diseño y modelado del microservicio Accounts aplicando DDD, CQRS y patrón Outbox.",
        "Comunicación asíncrona entre contextos de dominio con RabbitMQ.",
        "Backend en Spring Boot con arquitectura hexagonal.",
        "PostgreSQL para comandos y MongoDB para consultas.",
        "Modelado de dominio rico con agregados y Value Objects.",
        "Diagramas C4 para contexto, contenedores, componentes y código.",
        "Despliegue de microservicios con Docker.",
        "Toma y análisis de requerimientos con stakeholders.",
        "Diseño de interfaces en Figma orientadas a UX.",
        "Frontend en React con integración de APIs REST, JWT y diseño responsive.",
      ],
      repo: "https://github.com/JSarabino/AgroMercado",
    },
    {
      role: "Desarrollador Fullstack — Sistema Autoevaluación Docente",
      org: "Universidad del Cauca",
      date: "Julio 2023 — Diciembre 2023",
      description:
        "Aplicación web realizada con Angular y Express.js para gestionar la autoevaluación de docentes del programa de Ingeniería de Sistemas de la Universidad del Cauca.",
      points: [
        "Frontend en Angular 17 con arquitectura modular, diseño responsive y Angular Material.",
        "Backend con Node.js, Express y TypeScript estructurado por capas.",
        "Sequelize ORM para gestión de datos relacionales.",
        "Autenticación JWT y consumo de APIs REST.",
        "TypeScript Compiler y Nodemon en el flujo de desarrollo.",
        "Pruebas unitarias con Karma y Jasmine.",
        "Documentación técnica para mantenimiento y escalabilidad.",
      ],
      repo: "https://github.com/JSarabino/Sistema-autoevaluacion-docente",
    },
  ],
  projects: [
    {
      name: "AgroMercado",
      description:
        "Plataforma fullstack orientada a conectar productores locales con compradores urbanos, usando microservicios, DDD, CQRS, RabbitMQ, Spring Boot, React, Docker, PostgreSQL y MongoDB.",
      role: "Desarrollador Fullstack",
      problem:
        "Acortar la distancia entre productores rurales y compradores urbanos mediante una plataforma escalable y mantenible.",
      tags: ["Spring Boot", "React", "Docker", "PostgreSQL", "MongoDB", "RabbitMQ", "DDD", "CQRS", "JWT", "Microservicios"],
      repo: "https://github.com/JSarabino/AgroMercado",
    },
    {
      name: "Sistema Autoevaluación Docente",
      description:
        "Sistema web para gestionar procesos de autoevaluación docente, desarrollado con Angular, Node.js, Express, TypeScript, Sequelize y JWT.",
      role: "Desarrollador Fullstack",
      problem:
        "Digitalizar el proceso de autoevaluación docente, reduciendo tiempos y centralizando la información del programa.",
      tags: ["Angular 17", "Node.js", "Express", "TypeScript", "Sequelize", "JWT", "Angular Material", "Karma", "Jasmine"],
      repo: "https://github.com/JSarabino/Sistema-autoevaluacion-docente",
    },
  ],
  skills: {
    Backend: ["Java", "Spring Boot", "Spring Data JPA", "APIs REST", "JWT", "Node.js", "Express.js", "TypeScript"],
    Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React", "Bootstrap", "TailwindCSS", "Angular Material"],
    "Bases de datos": ["PostgreSQL", "MySQL", "MongoDB", "Sequelize ORM"],
    "DevOps y herramientas": ["Git", "GitHub", "Docker", "Postman", "Figma", "Jira"],
    "Arquitectura y prácticas": [
      "Microservicios", "Arquitectura hexagonal", "Domain-Driven Design",
      "CQRS", "Patrón Outbox", "Diagramas C4", "Metodologías ágiles", "Pruebas unitarias",
    ],
  },
  soft: [
    "Trabajo en equipo", "Resolución de problemas", "Comunicación asertiva",
    "Adaptabilidad", "Orientación a resultados", "Colaboración con stakeholders",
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

import { projects } from "./projects";

export const profile = {
  name: "Juan Camilo Sarabino Alegría",
  title: "Desarrollador backend · Java y Python",
  location: "Popayán, Colombia",
  summary:
    "Diseño APIs y microservicios para conectar sistemas. Trabajo con eventos para sincronizar datos y con IA para consultar documentos y adaptar material educativo.",
  emails: ["jsarabino.dev@gmail.com", "jsarabino@unicauca.edu.co"],
  github: "https://github.com/JSarabino",
  deployedSite: "https://jsarabino-portafolio.vercel.app/",
  linkedin: "https://www.linkedin.com/in/jsarabino",
  cv: "/CV_Juan_Camilo_Sarabino_Alegria.pdf",
  heroTech: ["Java", "Spring Boot", "Python", "FastAPI", "RabbitMQ", "RAG"],
  quickProfile: {
    looking: "Desarrollador backend junior",
    strengths: "Modelado de dominio, APIs REST y orquestación de servicios",
    evidence: projects.map(({ name }) => name).join(" · "),
    location: "Popayán, Colombia",
    availability: "Abierto a oportunidades remotas",
  },
  experience: [
    {
      role: "Desarrollador backend — NuevaMente",
      org: "Oracle Next Education · Alura · No Country",
      date: "2026",
      description: "Simulación laboral en un equipo multidisciplinario durante la hackatón ONE.",
      points: [
        "Acordé contratos HTTP con los equipos de Agentes y Data/IA para integrar sus servicios.",
        "Expuse el contenido y las evaluaciones del último ciclo al frontend y añadí pruebas de integración para recuperar revisiones interrumpidas.",
      ],
      repo: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE/pull/106",
    },
    {
      role: "Desarrollador fullstack — AgroMercado",
      org: "Universidad del Cauca",
      date: "Julio 2025 — Diciembre 2025",
      description: "Proyecto académico de comercialización agrícola en Popayán.",
      points: [
        "Documenté los límites entre servicios con diagramas C4 y preparé el entorno de ejecución con Docker.",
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
      Backend: ["Java", "Spring Boot", "Python", "FastAPI", "APIs REST", "JWT"],
      "Arquitectura y prácticas": ["Microservicios", "DDD", "CQRS", "Outbox", "RabbitMQ", "C4"],
      "IA aplicada": ["RAG", "LangChain", "Gemini", "FAISS", "Verificación de citas"],
      "Bases de datos": ["PostgreSQL", "MongoDB", "SQLite"],
      Herramientas: ["Git", "Docker", "OCI Object Storage", "Pytest", "Postman"],
      Frontend: ["React", "Angular", "TypeScript", "Tailwind CSS"],
    },
  },
  workStyle: [
    "Acuerdo con el equipo qué recibe y devuelve cada API.",
    "Documento las decisiones de arquitectura con diagramas y ejemplos.",
    "Pruebo qué ocurre si un servicio falla o una revisión se interrumpe.",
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

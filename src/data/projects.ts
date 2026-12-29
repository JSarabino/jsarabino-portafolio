export type ProjectSlug = "agromercado" | "bimbam-buy" | "nuevamente";
export type ProjectVisual = "architecture" | "retrieval" | "integration";

export interface ProjectEvidenceLink {
  label: string;
  url: string;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  category: string;
  type: string | null;
  description: string;
  heroFocus: string;
  contribution: string;
  cardTechnologies: string[];
  technologies: string[];
  repository: string;
  visual: ProjectVisual;
  context: string;
  objective: string;
  architecture: string[];
  challenges: string[];
  evidenceLinks: ProjectEvidenceLink[];
  teamContext?: string;
}

export const projects: Project[] = [
  {
    slug: "agromercado",
    name: "AgroMercado",
    category: "Arquitectura de software",
    type: "Proyecto académico",
    description:
      "Plataforma de comercialización agrícola que conecta productores locales con compradores urbanos mediante una arquitectura basada en microservicios y comunicación asíncrona.",
    heroFocus: "Arquitectura y microservicios",
    contribution:
      "Diseño y desarrollo backend del microservicio de cuentas, modelado de dominio, autenticación, integración de servicios y documentación de arquitectura.",
    cardTechnologies: ["Java", "Spring Boot", "DDD", "RabbitMQ", "PostgreSQL", "Docker"],
    technologies: [
      "Java",
      "Spring Boot",
      "DDD",
      "CQRS",
      "Outbox",
      "RabbitMQ",
      "PostgreSQL",
      "MongoDB",
      "Docker",
    ],
    repository: "https://github.com/JSarabino/AgroMercado",
    visual: "architecture",
    context:
      "La plataforma aborda la conexión entre productores locales y compradores urbanos en el contexto de la comercialización agrícola.",
    objective:
      "Facilitar esa conexión mediante una plataforma de comercialización agrícola basada en microservicios y comunicación asíncrona.",
    architecture: [
      "Arquitectura basada en microservicios y comunicación asíncrona.",
      "Diseño del microservicio de cuentas con modelado de dominio, DDD y CQRS.",
      "Uso de Outbox y RabbitMQ para la integración asíncrona.",
      "Persistencia con PostgreSQL y MongoDB; contenedores con Docker.",
    ],
    challenges: [],
    evidenceLinks: [
      {
        label: "Documentación de endpoints del backend",
        url: "https://github.com/JSarabino/AgroMercado/blob/main/Backend/ENDPOINTS.md",
      },
    ],
  },
  {
    slug: "bimbam-buy",
    name: "BimBam Buy",
    category: "Inteligencia artificial aplicada",
    type: null,
    description:
      "Asistente de inteligencia artificial especializado en documentación corporativa, con recuperación de información, generación de respuestas sustentadas y verificación de fuentes.",
    heroFocus: "Inteligencia artificial aplicada",
    contribution:
      "Desarrollo del sistema RAG, integración de modelos mediante APIs, recuperación vectorial, validación de respuestas, persistencia y despliegue en la nube.",
    cardTechnologies: ["Python", "RAG", "LangChain", "FAISS", "Gemini", "OCI"],
    technologies: [
      "Python",
      "RAG",
      "LangChain",
      "FAISS",
      "Gemini",
      "SQLite",
      "Docker",
      "Oracle Cloud Infrastructure",
    ],
    repository: "https://github.com/JSarabino/bimbam-buy-ai-agent",
    visual: "retrieval",
    context:
      "El proyecto se orienta a facilitar el trabajo con documentación corporativa mediante recuperación de información y respuestas sustentadas.",
    objective:
      "Desarrollar un asistente de inteligencia artificial con recuperación de información, generación de respuestas sustentadas y verificación de fuentes.",
    architecture: [
      "Sistema RAG con recuperación vectorial mediante FAISS.",
      "Integración de modelos mediante APIs y LangChain.",
      "Validación de respuestas y verificación de fuentes.",
      "Persistencia con SQLite y despliegue en Oracle Cloud Infrastructure con Docker.",
    ],
    challenges: [],
    evidenceLinks: [
      {
        label: "Documentación técnica del proyecto",
        url: "https://github.com/JSarabino/bimbam-buy-ai-agent/blob/main/docs/DOCUMENTACION_TECNICA.md",
      },
    ],
  },
  {
    slug: "nuevamente",
    name: "NuevaMente",
    category: "Backend e integración de servicios",
    type: "Proyecto colaborativo desarrollado en el programa Oracle Next Education y Alura, mediante la plataforma de simulación laboral No Country.",
    description:
      "Plataforma inteligente para transformar documentación técnica en contenido educativo adaptado a distintos perfiles de aprendizaje.",
    heroFocus: "Backend y orquestación",
    contribution:
      "Desarrollo de BackendAPI, diseño de arquitectura, integración de APIs, persistencia, gestión de estados y orquestación de procesos de generación, evaluación y revisión de contenido.",
    cardTechnologies: ["Python", "FastAPI", "APIs REST", "Pydantic", "HTTPX", "SQLite"],
    technologies: ["Python", "FastAPI", "APIs REST", "Pydantic", "HTTPX", "SQLite", "OCI Object Storage"],
    repository: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE",
    visual: "integration",
    context:
      "El proyecto parte de la necesidad de transformar documentación técnica en contenido educativo adaptado a distintos perfiles de aprendizaje.",
    objective:
      "Construir una plataforma inteligente que transforme documentación técnica en contenido educativo adaptado a distintos perfiles de aprendizaje.",
    architecture: [
      "BackendAPI desarrollado con Python y FastAPI.",
      "Integración de APIs REST mediante HTTPX y validación con Pydantic.",
      "Persistencia con SQLite y uso de OCI Object Storage.",
      "Orquestación de procesos de generación, evaluación y revisión de contenido.",
    ],
    challenges: [],
    teamContext: "RAG, agentes inteligentes y LangGraph.",
    evidenceLinks: [
      {
        label: "Orquestación automática de revisiones",
        url: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE/pull/103",
      },
      {
        label: "Pruebas de integración y recuperación de procesos",
        url: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE/pull/106",
      },
      {
        label: "Integración de resultados con frontend",
        url: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE/pull/110",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

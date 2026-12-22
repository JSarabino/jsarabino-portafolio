/** Cada caso distingue el aporte personal de la arquitectura del equipo. */
export interface Project {
  name: string;
  role: string;
  problem: string;
  contribution: string;
  solution: string;
  tags: string[];
  repo: string;
  evidence: string;
  label: string;
}

export const projects: Project[] = [
  {
    name: "AgroMercado",
    role: "Desarrollo fullstack · Backend de cuentas",
    problem: "Los productores de Popayán necesitan ofrecer sus productos directamente a compradores urbanos. ¿Cómo mantener las cuentas sincronizadas entre servicios?",
    contribution: "Diseñé el dominio de cuentas con DDD, implementé autenticación con JWT y separé las operaciones de escritura y consulta con CQRS.",
    solution: "Con el patrón Outbox, el cambio y su evento se guardan juntos. RabbitMQ permite comunicar el cambio a otros servicios de forma asíncrona.",
    tags: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "MongoDB",
      "RabbitMQ"
    ],
    repo: "https://github.com/JSarabino/AgroMercado",
    evidence: "https://github.com/JSarabino/AgroMercado/blob/main/Backend/ENDPOINTS.md",
    label: "Endpoints de la API"
  },
  {
    name: "BimBam Buy",
    role: "BimBam Assistant · IA aplicada",
    problem: "¿Cómo responder consultas sobre documentos internos y mostrar exactamente qué página respalda cada respuesta?",
    contribution: "Construí un asistente RAG en Python que busca fragmentos con FAISS, genera respuestas con Gemini y verifica las citas antes de mostrarlas.",
    solution: "Si la evidencia es insuficiente, el asistente lo indica. El índice reúne 108 fragmentos de 57 páginas de cinco PDF. Desplegué el servicio con Docker en OCI.",
    tags: [
      "Python",
      "LangChain",
      "FAISS",
      "Gemini",
      "Docker",
      "OCI"
    ],
    repo: "https://github.com/JSarabino/bimbam-buy-ai-agent",
    evidence: "https://github.com/JSarabino/bimbam-buy-ai-agent/blob/main/bimbam_assistant/application/rag_service.py",
    label: "Servicio RAG"
  },
  {
    name: "NuevaMente",
    role: "BackendAPI · Proyecto en equipo",
    problem: "¿Cómo adaptar un manual técnico a distintos niveles de aprendizaje y conservar el historial de cada revisión?",
    contribution: "Implementé en FastAPI la coordinación entre generación, evaluación y revisión. Definí cuándo pedir una corrección y cómo limitar los reintentos.",
    solution: "BackendAPI guarda estados e historial en SQLite y contenido en OCI Object Storage. Se comunica por HTTP con Data/IA y con el servicio de agentes del equipo, que usa LangGraph.",
    tags: [
      "Python",
      "FastAPI",
      "HTTPX",
      "SQLite",
      "OCI"
    ],
    repo: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE",
    evidence: "https://github.com/No-Country-simulation/G10-LATAM-EQUIPO-7-NUEVAMENTE/pull/103",
    label: "Mi aporte · PR #103"
  }
];

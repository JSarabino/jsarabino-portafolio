import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, FileText, Github } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/data/projects";
import { ProjectIcon } from "./ProjectCard";

function CaseStudySection({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <Card className={`border-border shadow-card ${className}`}>
      <CardContent className="p-6">
        <h2 className="font-display text-xl font-semibold tracking-tight">{title}</h2>
        <div className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
      </CardContent>
    </Card>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-identity-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function EvidenceLinks({ project }: { project: Project }) {
  return (
    <ul className="space-y-3">
      {project.evidenceLinks.map((evidence) => (
        <li key={evidence.url}>
          <a
            href={evidence.url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-start justify-between gap-4 rounded-md border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/60"
          >
            <span className="flex min-w-0 items-start gap-3">
              <FileText aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-identity-accent" />
              <span className="font-medium text-foreground">{evidence.label}</span>
            </span>
            <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-identity-accent" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="portfolio-container py-8 md:py-12">
      <Button asChild variant="ghost" className="-ml-3">
        <Link to="/" hash="proyectos">
          <ArrowLeft aria-hidden="true" className="size-4" /> Volver a proyectos
        </Link>
      </Button>

      <header className="mt-6 border-b border-border pb-8">
        <div className="flex items-start gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/50 text-identity-accent">
            <ProjectIcon visual={project.visual} className="size-7" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-identity-accent">{project.category}</p>
            {project.type && <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">{project.type}</p>}
          </div>
        </div>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">{project.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-6">
          <Button asChild>
            <a href={project.repository} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" className="size-4" /> Ver repositorio
            </a>
          </Button>
        </div>
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <CaseStudySection title="Contexto y problema abordado">
          <p>{project.context}</p>
        </CaseStudySection>
        <CaseStudySection title="Objetivo de la solución">
          <p>{project.objective}</p>
        </CaseStudySection>
        <CaseStudySection title="Rol y contribuciones personales">
          <p>{project.contribution}</p>
          {project.teamContext && (
            <div className="mt-5 rounded-md border border-border bg-secondary/30 p-4">
              <h3 className="text-sm font-semibold text-foreground">Contexto técnico del equipo</h3>
              <p className="mt-2">{project.teamContext}</p>
              <p className="mt-2 text-xs">Estas tecnologías describen el contexto del equipo y no se atribuyen como contribución individual.</p>
            </div>
          )}
        </CaseStudySection>
        <CaseStudySection title="Arquitectura y decisiones técnicas">
          <BulletList items={project.architecture} />
        </CaseStudySection>
        <CaseStudySection title="Desafíos técnicos">
          {project.challenges.length > 0 ? (
            <BulletList items={project.challenges} />
          ) : (
            <p>El detalle de los desafíos técnicos se incorporará posteriormente.</p>
          )}
        </CaseStudySection>
        <CaseStudySection title="Tecnologías utilizadas">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <Badge key={technology} variant="secondary" className="rounded-md text-xs font-normal">
                {technology}
              </Badge>
            ))}
          </div>
        </CaseStudySection>
      </div>

      <div className="mt-5 grid gap-5">
        <CaseStudySection title="Resultados y evidencias">
          <p>La evidencia técnica disponible se presenta mediante documentación y contribuciones públicas verificables, sin métricas no confirmadas.</p>
        </CaseStudySection>
        <CaseStudySection title="Repositorio y documentación técnica">
          <div className="mb-5">
            <Button asChild variant="outline" size="sm">
              <a href={project.repository} target="_blank" rel="noreferrer">
                <Github aria-hidden="true" className="size-4" /> Repositorio de GitHub
              </a>
            </Button>
          </div>
          <EvidenceLinks project={project} />
        </CaseStudySection>
      </div>
    </article>
  );
}

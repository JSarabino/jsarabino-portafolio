import { Link } from "@tanstack/react-router";
import { ArrowRight, FileSearch, Github, Network, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { projects } from "@/data/projects";
import type { Project, ProjectVisual } from "@/data/projects";
import { SectionHeader } from "./About";

const projectIcons: Record<ProjectVisual, LucideIcon> = {
  architecture: Network,
  retrieval: FileSearch,
  integration: Workflow,
};

export function ProjectIcon({ visual, className = "size-8" }: { visual: ProjectVisual; className?: string }) {
  const Icon = projectIcons[visual];
  return <Icon aria-hidden="true" className={className} />;
}

function ProjectItem({ project }: { project: Project }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
      <div className="relative flex aspect-[16/7] items-center justify-center border-b border-border bg-secondary/40">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-background text-identity-accent shadow-soft transition-transform group-hover:scale-105">
          <ProjectIcon visual={project.visual} />
        </div>
      </div>

      <CardHeader className="space-y-2 pb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-identity-accent">{project.category}</p>
        <h3 className="font-display text-xl font-semibold tracking-tight">{project.name}</h3>
      </CardHeader>

      <CardContent className="flex-1 space-y-5">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.cardTechnologies.map((technology) => (
            <Badge key={technology} variant="secondary" className="rounded-md text-xs font-normal">
              {technology}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="mt-auto flex-col gap-2 sm:flex-row">
        <Button asChild size="sm" className="w-full flex-1">
          <Link to="/proyectos/$slug" params={{ slug: project.slug }}>
            Ver caso de estudio <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="w-full flex-1">
          <a href={project.repository} target="_blank" rel="noreferrer">
            <Github aria-hidden="true" className="size-4" /> Repositorio de GitHub
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="portfolio-container scroll-mt-20 py-20 md:py-24">
      <SectionHeader
        eyebrow="Casos de estudio"
        title="Proyectos destacados"
        description="Soluciones de software que integran arquitectura, desarrollo backend e inteligencia artificial aplicada."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => <ProjectItem key={project.slug} project={project} />)}
      </div>
    </section>
  );
}

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { SectionHeader } from "./About";

function ProjectItem({ p }: { p: Project }) {
  return (
    <Card className="flex h-full min-w-0 flex-col border-border shadow-card">
      <CardHeader>
        <h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3>
        <p className="text-sm font-medium text-muted-foreground">{p.role}</p>
      </CardHeader>
      <CardContent className="flex-1 space-y-4 text-sm">
        <Field label="Problema" value={p.problem} />
        <Field label="Mi aporte" value={p.contribution} />
        <Field label="Cómo funciona" value={p.solution} />
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="rounded-md text-xs font-normal">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button asChild size="sm" className="w-full">
          <a href={p.evidence} target="_blank" rel="noreferrer">
            {p.label} <ExternalLink className="size-4" />
          </a>
        </Button>
        <Button asChild size="sm" variant="outline" className="w-full">
          <a href={p.repo} target="_blank" rel="noreferrer">
            <Github className="size-4" /> Ver código<span className="sr-only"> de {p.name}</span>
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 leading-relaxed text-foreground/90">{value}</p>
    </div>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
      <SectionHeader
        eyebrow="Proyectos destacados"
        title="Backend, arquitectura e IA aplicada"
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {projects.map((p) => <ProjectItem key={p.name} p={p} />)}
      </div>
    </section>
  );
}

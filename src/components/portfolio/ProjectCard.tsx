import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, FileText, Image as ImageIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./About";

type Project = typeof profile.projects[number];

function ProjectItem({ p }: { p: Project }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
      <div className="relative flex aspect-[16/8] items-center justify-center border-b border-border bg-gradient-to-br from-secondary/60 via-secondary/30 to-accent/10 text-muted-foreground">
        <div className="flex flex-col items-center gap-2 text-xs">
          <ImageIcon className="size-6 opacity-60" />
          <span>Captura del proyecto próximamente</span>
        </div>
        <Badge variant="secondary" className="absolute right-3 top-3 rounded-md text-xs">{p.status}</Badge>
      </div>

      <CardHeader>
        <h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3>
        <p className="text-xs font-medium text-accent">{p.role}</p>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 text-sm">
        <Field label="Problema" value={p.problem} />
        <Field label="Mi contribución" value={p.contribution} />
        <Field label="Desafío técnico" value={p.challenge} />
        <Field label="Solución técnica" value={p.solution} />

        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Tecnologías</p>
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Badge key={t} variant="secondary" className="rounded-md text-xs font-normal">{t}</Badge>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Evidencia:</span> {p.evidence}
        </p>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2">
        <Button asChild size="sm" variant="outline" className="flex-1">
          <a href={p.repo} target="_blank" rel="noreferrer">
            <Github className="size-4" /> Ver código
          </a>
        </Button>
        <Button asChild size="sm" className="flex-1">
          <a href={`${p.repo}#readme`} target="_blank" rel="noreferrer">
            <FileText className="size-4" /> Ver README técnico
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
        title="Mini casos de estudio"
        description="Proyectos reales donde he aplicado arquitectura, desarrollo fullstack y trabajo con stakeholders."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {profile.projects.map((p) => <ProjectItem key={p.name} p={p} />)}
      </div>
    </section>
  );
}

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Info } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";

type Project = typeof profile.projects[number];

function ProjectItem({ p }: { p: Project }) {
  return (
    <Card className="group flex h-full flex-col border-border shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3>
            <p className="mt-1 text-xs font-medium text-accent">{p.role}</p>
          </div>
          <div className="rounded-lg bg-accent-gradient p-2 text-primary-foreground opacity-80">
            <span className="block size-5" aria-hidden />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-md text-xs font-normal">{t}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button asChild size="sm" variant="outline" className="flex-1">
          <a href={p.repo} target="_blank" rel="noreferrer">
            <Github className="size-4" /> Ver código
          </a>
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="flex-1">
              <Info className="size-4" /> Ver detalles
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{p.name}</DialogTitle>
              <DialogDescription>{p.role}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-foreground">Descripción</h4>
                <p className="mt-1 text-muted-foreground">{p.description}</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Problema que resuelve</h4>
                <p className="mt-1 text-muted-foreground">{p.problem}</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Tecnologías</h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline" className="rounded-md text-xs">{t}</Badge>
                  ))}
                </div>
              </div>
              <p className="rounded-md border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
                Demo en vivo próximamente.
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-4 py-20 md:py-24">
      <SectionHeader
        eyebrow="Proyectos"
        title="Casos de estudio destacados"
        description="Proyectos donde he aplicado arquitectura, desarrollo fullstack y trabajo con stakeholders."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {profile.projects.map((p) => <ProjectItem key={p.name} p={p} />)}
      </div>
    </section>
  );
}

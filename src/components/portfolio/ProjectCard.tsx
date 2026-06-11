import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, FileText, Image as ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./About";

type Project = typeof profile.projects[number];

function ProjectSlider({ name }: { name: string }) {
  const slides = [1, 2, 3, 4];
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  return (
    <div className="relative aspect-[16/8] overflow-hidden border-b border-border bg-gradient-to-br from-secondary/60 via-secondary/30 to-accent/10">
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((n) => (
          <div
            key={n}
            className="flex h-full w-full shrink-0 flex-col items-center justify-center gap-2 text-xs text-muted-foreground"
          >
            <ImageIcon className="size-6 opacity-60" />
            <span>Captura {n} de {name} próximamente</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Captura anterior"
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/80 p-1.5 text-foreground/80 backdrop-blur transition hover:bg-background"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Siguiente captura"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/80 p-1.5 text-foreground/80 backdrop-blur transition hover:bg-background"
      >
        <ChevronRight className="size-4" />
      </button>

      <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir a captura ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`size-1.5 rounded-full transition ${
              i === index ? "w-4 bg-accent" : "bg-muted-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectItem({ p }: { p: Project }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
      <div className="relative">
        <ProjectSlider name={p.name} />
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

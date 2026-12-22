import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { Download, Github, Linkedin, Mail, MapPin, ArrowRight, Server, Network, Workflow } from "lucide-react";

export function Hero() {
  const icons = [Server, Network, Workflow];

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-gradient opacity-[0.04] dark:opacity-100" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,oklch(0.72_0.12_215/0.15),transparent_70%)]" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="min-w-0">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
            Abierto a nuevas oportunidades · Remoto
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-accent md:text-xl">{profile.heroTitle}</p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" /> {profile.location}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {profile.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {profile.heroTech.map((t) => (
              <Badge key={t} variant="secondary" className="rounded-md font-medium">{t}</Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#proyectos">Ver proyectos <ArrowRight className="size-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.cv} download><Download className="size-4" /> Descargar CV</a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Github className="size-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Linkedin className="size-4" /> LinkedIn
            </a>
            <a href={`mailto:${profile.emails[0]}`} className="inline-flex min-w-0 items-center gap-1.5 break-all hover:text-foreground">
              <Mail className="size-4" /> {profile.emails[0]}
            </a>
          </div>
        </div>

        <div className="relative min-w-0 lg:justify-self-end">
          <Card className="relative w-full border-border shadow-card lg:w-[420px]">
            <CardContent className="p-6">
              <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Áreas de especialización
              </h2>
              <ul className="space-y-6">
                {profile.specializations.map(({ title, description }, index) => {
                  const Icon = icons[index] ?? Server;
                  return (
                  <li key={title} className="flex items-start gap-3">
                    <span className="shrink-0 rounded-md bg-accent/15 p-2 text-accent">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold leading-snug">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                    </div>
                  </li>
                  );
                })}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                Competencias desarrolladas principalmente en AgroMercado, BimBam Buy y NuevaMente.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

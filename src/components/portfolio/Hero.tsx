import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { Download, Github, Linkedin, Mail, MapPin, ArrowRight, Briefcase, Target, Sparkles, CheckCircle2 } from "lucide-react";

export function Hero() {
  const q = profile.quickProfile;
  const rows = [
    { icon: Briefcase, label: "Busco", value: q.looking },
    { icon: Sparkles, label: "Fortalezas", value: q.strengths },
    { icon: Target, label: "Mejor evidencia", value: q.evidence },
    { icon: MapPin, label: "Ubicación", value: q.location },
    { icon: CheckCircle2, label: "Disponibilidad", value: q.availability },
  ];

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-gradient opacity-[0.04] dark:opacity-100" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,oklch(0.72_0.12_215/0.15),transparent_70%)]" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-accent"></span>
            </span>
            Disponible para nuevas oportunidades
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-accent md:text-xl">{profile.title}</p>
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
              <a href="#contacto">Contactarme</a>
            </Button>
            <Button asChild size="lg" variant="ghost">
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
            <a href={`mailto:${profile.emails[0]}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Mail className="size-4" /> {profile.emails[0]}
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up lg:justify-self-end" style={{ animationDelay: "0.15s" }}>
          <Card className="relative w-full border-border shadow-card lg:w-[420px]">
            <div className="absolute -inset-1 -z-10 rounded-2xl bg-accent-gradient opacity-20 blur-xl" />
            <CardContent className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  Perfil rápido
                </p>
                <Badge variant="outline" className="rounded-md text-xs">Para reclutadores</Badge>
              </div>
              <ul className="space-y-3">
                {rows.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-3">
                    <span className="mt-0.5 rounded-md bg-accent/15 p-1.5 text-accent">
                      <Icon className="size-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                      <p className="text-sm font-medium leading-snug">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

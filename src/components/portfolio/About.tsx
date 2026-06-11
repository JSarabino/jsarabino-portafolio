import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { Workflow } from "lucide-react";

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-4 py-20 md:py-24">
      <SectionHeader eyebrow="Sobre mí" title="Desarrollador fullstack con foco en software mantenible" />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            Soy <strong className="text-foreground">tesista de Ingeniería de Sistemas</strong> en la Universidad del Cauca.
            Me enfoco en construir aplicaciones web fullstack mantenibles.
          </p>
          <p>
            Me interesa especialmente el <strong className="text-foreground">backend, la arquitectura limpia, los microservicios</strong> y el desarrollo frontend funcional.
          </p>
          <p>
            Busco crecer como desarrollador junior/fullstack en equipos donde pueda aportar, aprender y documentar bien.
          </p>
        </div>

        <Card className="border-border shadow-card">
          <CardContent className="p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold">
              <span className="rounded-md bg-accent/15 p-1.5 text-accent"><Workflow className="size-4" /></span>
              Forma de trabajo
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {profile.workStyle.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-muted-foreground">{description}</p>}
    </div>
  );
}

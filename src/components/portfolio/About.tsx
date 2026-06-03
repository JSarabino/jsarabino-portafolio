import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { Target } from "lucide-react";

const strengths = [
  "Adaptabilidad",
  "Trabajo en equipo",
  "Orientación a resultados",
  "Comunicación asertiva",
  "Resolución de problemas",
];

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-4 py-20 md:py-24">
      <SectionHeader eyebrow="Sobre mí" title="Desarrollador con foco en arquitecturas claras y mantenibles" />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            Soy estudiante y tesista de <strong className="text-foreground">Ingeniería de Sistemas</strong> en la
            Universidad del Cauca. Trabajo en el desarrollo frontend y backend de aplicaciones web,
            con experiencia construyendo sistemas distribuidos basados en microservicios, APIs REST y
            autenticación JWT.
          </p>
          <p>
            Disfruto modelar dominios complejos con Domain-Driven Design, diseñar arquitecturas hexagonales
            y aplicar patrones como CQRS u Outbox para resolver problemas reales. En el frontend valoro
            interfaces accesibles, claras y enfocadas en la experiencia del usuario.
          </p>
          <p>
            Busco oportunidades donde pueda crecer técnicamente, aportar en equipo y construir software
            que se mantenga bien con el tiempo.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {strengths.map((s) => (
              <Badge key={s} variant="outline" className="rounded-md">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        <Card className="border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="rounded-md bg-accent/15 p-1.5 text-accent">
                <Target className="size-4" />
              </span>
              Actualmente enfocado en
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-2 gap-2">
              {profile.focus.map((f) => (
                <li
                  key={f}
                  className="rounded-md border border-border bg-secondary/40 px-3 py-2 text-sm font-medium"
                >
                  {f}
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

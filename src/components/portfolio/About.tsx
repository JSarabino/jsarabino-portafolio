import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { Workflow } from "lucide-react";

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-4 py-20 md:py-24">
      <SectionHeader eyebrow="Sobre mí" title="Cómo diseño un servicio" />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            Soy <strong className="text-foreground">tesista de Ingeniería de Sistemas</strong> en la Universidad del Cauca.
            Me interesa decidir qué datos le pertenecen a cada servicio y cómo compartirlos sin acoplar todo el sistema.
          </p>
          <p>
            Por ejemplo, cuando un agente revisa contenido educativo, la API debe saber qué versión evaluó, qué ocurrió si falló y desde dónde puede retomar el proceso.
          </p>
          <p>
            También he trabajado con React y Angular. Esa experiencia me ayuda a diseñar respuestas de API que el frontend pueda usar directamente.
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

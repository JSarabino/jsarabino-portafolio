import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Badge } from "@/components/ui/badge";
import { Briefcase, ExternalLink } from "lucide-react";

export function ExperienceTimeline() {
  return (
    <section id="experiencia" className="bg-secondary/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader eyebrow="Experiencia" title="Simulación laboral y proyectos académicos" />

        <ol className="relative mt-12 space-y-10 border-l-2 border-border pl-6 md:pl-10">
          {profile.experience.map((exp) => (
            <li key={exp.role} className="relative">
              <span className="absolute -left-[34px] flex size-7 items-center justify-center rounded-full border-2 border-border bg-background text-accent md:-left-[46px]">
                <Briefcase className="size-3.5" />
              </span>
              <article className="rounded-xl border border-border bg-card p-6 shadow-card">
                <header className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{exp.role}</h3>
                  <Badge variant="outline" className="rounded-md font-mono text-xs">
                    {exp.date}
                  </Badge>
                </header>
                <p className="mt-1 text-sm font-medium text-accent">{exp.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>

                <ul className="mt-4 grid gap-1.5 text-sm text-foreground/90">
                  {exp.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {exp.repo && (
                  <a
                    href={exp.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    Ver en GitHub <ExternalLink className="size-3.5" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

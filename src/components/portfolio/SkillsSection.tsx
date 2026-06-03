import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Server, Wrench, Layers, Sparkles } from "lucide-react";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Backend: Server,
  Frontend: Code2,
  "Bases de datos": Database,
  "DevOps y herramientas": Wrench,
  "Arquitectura y prácticas": Layers,
};

export function SkillsSection() {
  return (
    <section id="habilidades" className="bg-secondary/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader eyebrow="Habilidades" title="Stack técnico y prácticas" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(profile.skills).map(([category, items]) => {
            const Icon = icons[category] ?? Code2;
            return (
              <Card key={category} className="border-border shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <span className="rounded-md bg-accent/15 p-1.5 text-accent">
                      <Icon className="size-4" />
                    </span>
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((s) => (
                      <Badge key={s} variant="secondary" className="rounded-md font-normal">{s}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12">
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
            <Sparkles className="size-5 text-accent" /> Habilidades blandas
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.soft.map((s) => (
              <div key={s} className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium shadow-card">
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

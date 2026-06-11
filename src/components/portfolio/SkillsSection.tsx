import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Server, Wrench, Layers, GraduationCap, Sparkles } from "lucide-react";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Backend: Server,
  Frontend: Code2,
  "Bases de datos": Database,
  Herramientas: Wrench,
  "Arquitectura y prácticas": Layers,
  General: Sparkles,
};

const groupMeta: Record<string, { icon: React.ComponentType<{ className?: string }>; tone: string }> = {
  "Uso en proyectos principales": { icon: Sparkles, tone: "text-accent" },
  "Conocimiento complementario": { icon: Layers, tone: "text-muted-foreground" },
  "Actualmente aprendiendo": { icon: GraduationCap, tone: "text-accent" },
};

export function SkillsSection() {
  return (
    <section id="habilidades" className="bg-secondary/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="Habilidades"
          title="Stack agrupado por evidencia"
          description="Organizado según el nivel real de uso: en proyectos, conocimiento complementario y aprendizaje actual."
        />

        <div className="mt-10 space-y-10">
          {Object.entries(profile.skillGroups).map(([groupName, categories]) => {
            const meta = groupMeta[groupName];
            const GroupIcon = meta?.icon ?? Sparkles;
            return (
              <div key={groupName}>
                <h3 className={`flex items-center gap-2 font-display text-lg font-semibold ${meta?.tone ?? ""}`}>
                  <GroupIcon className="size-5" /> {groupName}
                </h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {Object.entries(categories).map(([category, items]) => {
                    const Icon = icons[category] ?? Code2;
                    return (
                      <Card key={category} className="border-border shadow-card">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-sm">
                            <span className="rounded-md bg-accent/15 p-1.5 text-accent">
                              <Icon className="size-3.5" />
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

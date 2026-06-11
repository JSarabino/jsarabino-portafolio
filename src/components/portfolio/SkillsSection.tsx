import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Server, Wrench, Layers, Boxes } from "lucide-react";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Backend: Server,
  Frontend: Code2,
  "Bases de datos": Database,
  Herramientas: Wrench,
  "Arquitectura y prácticas": Layers,
  General: Boxes,
};

export function SkillsSection() {
  const categories = profile.skillGroups["Uso en proyectos principales"];
  return (
    <section id="habilidades" className="bg-secondary/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="Habilidades"
          title="Stack agrupado por evidencia"
          description="Tecnologías usadas en proyectos reales y conocimientos complementarios aplicados en su desarrollo."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
    </section>
  );
}

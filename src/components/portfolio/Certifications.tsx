import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Card, CardContent } from "@/components/ui/card";
import { Award, GraduationCap, Languages } from "lucide-react";

export function Certifications() {
  return (
    <section id="certificaciones" className="mx-auto max-w-6xl px-4 py-20 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeader eyebrow="Educación" title="Formación académica" />
          <Card className="mt-6 border-border shadow-card">
            <CardContent className="flex gap-4 p-6">
              <span className="rounded-md bg-accent/15 p-2 text-accent">
                <GraduationCap className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{profile.education.program}</h3>
                <p className="text-sm text-muted-foreground">{profile.education.school}</p>
                <p className="text-sm text-muted-foreground">{profile.education.place}</p>
                <p className="mt-2 inline-flex rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                  {profile.education.status}
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Languages className="size-5 text-accent" /> Idiomas
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.languages.map((l) => (
                <span key={l.name} className="rounded-md border border-border bg-card px-3 py-2 text-sm shadow-card">
                  <strong>{l.name}</strong> · {l.level}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <SectionHeader eyebrow="Certificaciones" title="Cursos y credenciales" />
          <div className="mt-6 grid gap-3">
            {profile.certifications.map((c) => (
              <Card key={c} className="border-border shadow-card transition-all hover:-translate-y-0.5">
                <CardContent className="flex items-center gap-3 p-4">
                  <span className="rounded-md bg-accent/15 p-2 text-accent">
                    <Award className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{c}</span>
                </CardContent>
              </Card>
            ))}
            <p className="mt-2 text-xs text-muted-foreground">Referencias disponibles bajo solicitud.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

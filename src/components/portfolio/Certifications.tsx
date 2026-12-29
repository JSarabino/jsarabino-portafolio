import { Award, BookOpen, GraduationCap, Languages } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { SectionHeader } from "./About";

export function Formacion() {
  return (
    <section id="formacion" className="portfolio-container scroll-mt-20 py-20 md:py-24">
      <SectionHeader eyebrow="Formación" title="Educación, certificaciones y aprendizaje" />
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <GraduationCap aria-hidden="true" className="size-5 text-identity-accent" /> Educación
          </h3>
          <Card className="mt-4 border-border shadow-card">
            <CardContent className="p-5">
              <h4 className="font-display text-lg font-semibold">{profile.education.program}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{profile.education.school}</p>
              <p className="text-sm text-muted-foreground">{profile.education.place}</p>
              <p className="mt-3 inline-flex rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                {profile.education.status}
              </p>
            </CardContent>
          </Card>
          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-sm font-semibold">
              <Languages aria-hidden="true" className="size-4 text-identity-accent" /> Idiomas
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.languages.map((language) => (
                <span key={language.name} className="rounded-md border border-border bg-card px-3 py-2 text-sm shadow-card">
                  <strong>{language.name}</strong> · {language.level}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Award aria-hidden="true" className="size-5 text-identity-accent" /> Certificaciones
          </h3>
          <div className="mt-4 grid gap-3">
            {profile.certifications.map((certification) => (
              <Card key={certification} className="border-border shadow-card">
                <CardContent className="p-4 text-sm font-medium">{certification}</CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Referencias disponibles bajo solicitud.</p>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <BookOpen aria-hidden="true" className="size-5 text-identity-accent" /> Actualmente aprendiendo
          </h3>
          <Card className="mt-4 border-border shadow-card">
            <CardContent className="p-4">
              <ul className="space-y-3">
                {profile.learning.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-identity-accent" />
                    <span>{item}</span>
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

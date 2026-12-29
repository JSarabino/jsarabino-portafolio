import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { Download, Github, Linkedin, Mail, MapPin, ArrowRight, GraduationCap, BriefcaseBusiness, FolderGit2, ExternalLink } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

function ProfileItem({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="shrink-0 rounded-lg bg-secondary p-2.5 text-identity-accent"><Icon aria-hidden="true" className="size-5" /></span>
      <div className="min-w-0 flex-1">
        <h3 className="mb-1.5 text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="text-[15px] leading-relaxed text-foreground md:text-base">{children}</div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="scroll-mt-20">
      <div className="portfolio-container grid gap-10 py-10 md:py-14 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:items-center xl:gap-16 xl:py-16">
        <div className="min-w-0">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-medium text-secondary-foreground sm:text-sm">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-identity-accent" />
            {profile.availability.label}
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            {profile.photo && <img src={profile.photo.url} alt={profile.photo.alt} width={120} height={120} fetchPriority="high" className="size-22 shrink-0 rounded-full border border-border object-cover sm:size-30" />}
            <h1 aria-label={profile.name} className="min-w-0 font-display text-[clamp(1.25rem,5.5vw,2.25rem)] font-bold leading-[1.06] tracking-tight sm:text-[clamp(2.25rem,4.6vw,4.25rem)]">
              <span className="block">{profile.name.split(" ").slice(0, 2).join(" ")}</span>
              <span className="block">{profile.name.split(" ").slice(2).join(" ")}</span>
            </h1>
          </div>
          <p className="mt-4 text-[clamp(1.375rem,2vw,1.625rem)] font-medium text-identity-accent">{profile.title}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin aria-hidden="true" className="size-4" />{profile.location}</p>
          <p className="mt-6 max-w-[62ch] text-justify text-lg leading-[1.75] text-muted-foreground 2xl:text-xl">{profile.heroSummary}</p>
          <div className="mt-6">
            <h2 className="mb-3 text-sm font-semibold text-foreground">Tecnologías principales</h2>
            <div className="flex flex-wrap gap-2">
              {profile.heroTech.map((tech) => <Badge key={tech} variant="secondary" className="rounded-md border border-border px-3 py-1 text-[13px] font-medium sm:text-sm">{tech}</Badge>)}
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12"><a href="#proyectos">Ver proyectos<ArrowRight aria-hidden="true" className="size-4" /></a></Button>
            <Button asChild size="lg" variant="outline" className="h-12"><a href="#contacto">Contactarme<Mail aria-hidden="true" className="size-4" /></a></Button>
            <Button asChild size="lg" variant="ghost" className="h-12"><a href={profile.cv} download><Download aria-hidden="true" className="size-4" />Descargar CV</a></Button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:text-foreground"><Github aria-hidden="true" className="size-4" />GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:text-foreground"><Linkedin aria-hidden="true" className="size-4" />LinkedIn</a>
            <a href={`mailto:${profile.emails[0]}`} className="inline-flex min-h-11 min-w-0 items-center gap-1.5 break-all hover:text-foreground"><Mail aria-hidden="true" className="size-4 shrink-0" />{profile.emails[0]}</a>
          </div>
        </div>
        <Card className="w-full border-border shadow-card">
          <CardContent className="p-6 sm:p-8">
            <h2 className="mb-7 font-display text-xl font-semibold tracking-tight">Perfil profesional</h2>
            <div className="space-y-6">
              <ProfileItem icon={GraduationCap} title="Formación"><p className="font-medium">{profile.education.program}</p><p className="text-muted-foreground">{profile.education.school} · {profile.education.status}</p></ProfileItem>
              <ProfileItem icon={BriefcaseBusiness} title="Modalidad de trabajo"><p className="font-medium">{profile.availability.modes}</p></ProfileItem>
              <ProfileItem icon={MapPin} title="Disponibilidad presencial"><p className="font-medium">{profile.availability.onsiteCities}</p></ProfileItem>
              <div className="border-t border-border pt-6">
                <ProfileItem icon={FolderGit2} title="Proyectos destacados">
                  <ul className="space-y-2">
                    {projects.map((project) => <li key={project.name}><a href={project.repository} target="_blank" rel="noreferrer" className="group flex min-h-11 items-start justify-between gap-3 rounded-md py-2 hover:text-identity-accent"><span><span className="font-semibold">{project.name}</span><span className="block text-sm text-muted-foreground">{project.heroFocus}.</span></span><ExternalLink aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-muted-foreground group-hover:text-identity-accent" /></a></li>)}
                  </ul>
                </ProfileItem>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

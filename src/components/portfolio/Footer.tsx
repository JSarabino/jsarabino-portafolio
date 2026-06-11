import { profile } from "@/data/profile";
import { Github, Linkedin, ExternalLink } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold">{profile.name}</p>
          <p className="text-xs text-muted-foreground">{profile.title}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
          <a href={profile.githubPortfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            <Github className="size-3.5" /> Repo del portafolio
          </a>
          <a href={profile.deployedSite} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            <ExternalLink className="size-3.5" /> Sitio en Vercel
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            <Linkedin className="size-3.5" /> LinkedIn
          </a>
        </div>
        <p className="text-xs text-muted-foreground">© {year} · React + TypeScript + Tailwind</p>
      </div>
    </footer>
  );
}

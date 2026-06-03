import { profile } from "@/data/profile";
import { Github, Linkedin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold">{profile.name}</p>
          <p className="text-xs text-muted-foreground">{profile.title}</p>
        </div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-md p-2 hover:bg-secondary hover:text-foreground">
            <Github className="size-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-md p-2 hover:bg-secondary hover:text-foreground">
            <Linkedin className="size-4" />
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          © {year} · Desarrollado con React, TypeScript y TailwindCSS.
        </p>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Download, Github, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useTheme } from "@/hooks/use-theme";

const links = [
  { hash: "inicio", label: "Inicio" },
  { hash: "proyectos", label: "Proyectos" },
  { hash: "formacion", label: "Formación" },
  { hash: "contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="portfolio-container flex items-center justify-between gap-3 py-3" aria-label="Principal">
        <Link to="/" hash="inicio" className="font-display text-lg font-bold tracking-tight">
          JS<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => (
            <li key={link.hash}>
              <Link
                to="/"
                hash={link.hash}
                className="rounded-md px-2.5 py-2 text-[15px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Cambiar tema"
            className="inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github className="size-4" /> GitHub
            </a>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={profile.cv} download>
              <Download className="size-4" /> Descargar CV
            </a>
          </Button>
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex size-11 items-center justify-center rounded-md xl:hidden"
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background xl:hidden">
          <ul className="portfolio-container flex flex-col py-2">
            {links.map((link) => (
              <li key={link.hash}>
                <Link
                  to="/"
                  hash={link.hash}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2.5 py-2 text-[15px] font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="flex gap-2 px-3 py-3 sm:hidden">
              <Button asChild variant="outline" size="sm" className="flex-1">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github className="size-4" /> GitHub
                </a>
              </Button>
              <Button asChild size="sm" className="flex-1">
                <a href={profile.cv} download>
                  <Download className="size-4" /> CV
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

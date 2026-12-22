import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contacto" className="bg-secondary/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="Contacto"
          title="¿Hablamos sobre una oportunidad?"
          description="Busco oportunidades como desarrollador backend junior en equipos que trabajen con Java, Python o integración de servicios de IA."
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <ContactItem icon={<Mail className="size-4" />} label="Correo personal" value={profile.emails[0]} href={`mailto:${profile.emails[0]}`} />
          <ContactItem icon={<Mail className="size-4" />} label="Correo universitario" value={profile.emails[1]} href={`mailto:${profile.emails[1]}`} />
          <ContactItem icon={<Github className="size-4" />} label="GitHub" value="github.com/JSarabino" href={profile.github} />
          <ContactItem icon={<Linkedin className="size-4" />} label="LinkedIn" value="linkedin.com/in/jsarabino" href={profile.linkedin} />
          <ContactItem icon={<MapPin className="size-4" />} label="Ubicación" value={profile.location} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${profile.emails[0]}?subject=${encodeURIComponent("Oportunidad — Juan Camilo Sarabino")}`}>
              <Mail className="size-4" /> Escribirme un correo
            </a>
          </Button>
          <p className="text-xs text-muted-foreground">
            El botón abre tu cliente de correo. Referencias disponibles bajo solicitud.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-card transition-colors hover:bg-secondary/60">
      <span className="rounded-md bg-accent/15 p-2 text-accent">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{content}</a> : content;
}

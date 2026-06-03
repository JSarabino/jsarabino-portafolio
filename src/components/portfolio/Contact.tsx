import { useState } from "react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./About";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto desde portafolio — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.emails[0]}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contacto" className="bg-secondary/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="Contacto"
          title="¿Trabajamos juntos?"
          description="Estoy abierto a oportunidades como desarrollador fullstack, backend o frontend, especialmente en proyectos donde pueda aportar en arquitectura, desarrollo web, APIs REST y soluciones escalables."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            <ContactItem icon={<Mail className="size-4" />} label="Email principal" value={profile.emails[0]} href={`mailto:${profile.emails[0]}`} />
            <ContactItem icon={<Mail className="size-4" />} label="Email alternativo" value={profile.emails[1]} href={`mailto:${profile.emails[1]}`} />
            <ContactItem icon={<Github className="size-4" />} label="GitHub" value="JSarabino" href={profile.github} />
            <ContactItem icon={<Linkedin className="size-4" />} label="LinkedIn" value="in/jsarabino" href={profile.linkedin} />
            <ContactItem icon={<MapPin className="size-4" />} label="Ubicación" value={profile.location} />
          </div>

          <Card className="border-border shadow-card">
            <CardContent className="p-6">
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Nombre</Label>
                    <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Tu nombre" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="tu@email.com" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Cuéntame sobre la oportunidad..." />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="size-4" /> Enviar mensaje
                </Button>
              </form>
            </CardContent>
          </Card>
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

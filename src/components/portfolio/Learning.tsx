import { profile } from "@/data/profile";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export function Learning() {
  return (
    <section id="aprendiendo" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-accent/15 p-1.5 text-accent"><GraduationCap className="size-4" /></span>
        <h2 className="font-display text-xl font-semibold">Actualmente aprendiendo</h2>
      </div>
      <Card className="mt-4 border-border shadow-card">
        <CardContent className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.learning.map((l) => (
            <div key={l} className="rounded-md border border-dashed border-border bg-secondary/30 px-3 py-2 text-sm">
              {l}
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

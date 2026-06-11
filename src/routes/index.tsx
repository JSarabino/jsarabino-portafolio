import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { Projects } from "@/components/portfolio/ProjectCard";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { Learning } from "@/components/portfolio/Learning";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { profile } from "@/data/profile";

const title = "Juan Camilo Sarabino Alegría | Fullstack Developer";
const description =
  "Portafolio profesional de Juan Camilo Sarabino Alegría, desarrollador fullstack con experiencia en Java, Spring Boot, React, Angular, Docker, microservicios, APIs REST y arquitectura limpia.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Developer / Fullstack Developer",
  email: profile.emails[0],
  url: profile.deployedSite,
  sameAs: [profile.github, profile.linkedin, profile.githubPortfolio],
  address: { "@type": "PostalAddress", addressLocality: "Popayán", addressCountry: "CO" },
  knowsAbout: profile.heroTech,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad del Cauca" },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: profile.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: profile.deployedSite },
      { property: "og:site_name", content: profile.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: profile.deployedSite }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <Projects />
        <SkillsSection />
        <Learning />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

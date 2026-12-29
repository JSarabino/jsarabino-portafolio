import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { ProjectCaseStudy } from "@/components/portfolio/ProjectCaseStudy";
import { getProjectBySlug } from "@/data/projects";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/proyectos/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) {
      throw notFound();
    }
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Proyecto no encontrado | ${profile.name}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    const title = `${loaderData.name} | ${profile.name}`;
    const description = loaderData.description;
    const url = `${profile.deployedSite}proyectos/${loaderData.slug}`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProjectDetailPage,
  errorComponent: ProjectDetailError,
  notFoundComponent: ProjectDetailNotFound,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <ProjectCaseStudy project={project} />
      </main>
      <Footer />
    </div>
  );
}

function ProjectDetailNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-identity-accent">Proyectos</p>
        <h1 className="mt-3 font-display text-3xl font-bold">Proyecto no encontrado</h1>
        <p className="mt-3 text-muted-foreground">La dirección no corresponde a un caso de estudio disponible.</p>
        <Link to="/" hash="proyectos" className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Volver a proyectos
        </Link>
      </div>
    </div>
  );
}

function ProjectDetailError({ reset }: ErrorComponentProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-bold">No se pudo cargar el caso de estudio</h1>
        <p className="mt-3 text-muted-foreground">Puedes intentarlo de nuevo o regresar a la sección de proyectos.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Intentar de nuevo
          </button>
          <Link to="/" hash="proyectos" className="rounded-md border border-border px-4 py-2 text-sm font-medium">
            Volver a proyectos
          </Link>
        </div>
      </div>
    </div>
  );
}

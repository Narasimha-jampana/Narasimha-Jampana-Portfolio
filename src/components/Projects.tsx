import { useState } from 'react';
import { BookOpen, ExternalLink, Github, Info, Maximize2 } from 'lucide-react';
import { ProjectItem, projects } from '@/data/projects';
import { ProjectDetails } from '@/components/ProjectDetails';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [enlargedProject, setEnlargedProject] = useState<ProjectItem | null>(null);

  const flagship = projects.find((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2
            className="font-heading font-bold text-foreground"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
          >
            Featured Projects
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            Full-stack and frontend applications built with React.js, Python, FastAPI, PostgreSQL, and Firebase.
          </p>
        </div>

        {/* Flagship Project */}
        {flagship && (
          <article className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-200 hover:shadow-md">
            <div className="grid lg:grid-cols-12">
              {/* Browser-style Preview Frame */}
              <div className="flex flex-col justify-center border-b border-border bg-surface p-5 sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-border bg-card px-3 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  </div>
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    me-store-12.web.app
                  </span>
                  <button
                    type="button"
                    onClick={() => setEnlargedProject(flagship)}
                    aria-label={`Enlarge ${flagship.name} screenshot`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setEnlargedProject(flagship)}
                  aria-label={`View full ${flagship.name} screenshot`}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-b-lg border border-border bg-background text-left"
                >
                  <img
                    src={flagship.screenshot}
                    alt={flagship.screenshotAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                  />
                </button>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6">
                <div>
                  <span className="inline-flex items-center rounded-md border border-primary/30 bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                    Flagship Project
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-foreground">
                    {flagship.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
                    {flagship.summary}
                  </p>

                  {flagship.reviewerNote && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-border bg-surface p-3 text-xs sm:text-sm text-foreground">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{flagship.reviewerNote}</span>
                    </div>
                  )}

                  <div className="mt-4 rounded-lg border border-border bg-surface/60 p-3 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Live Application:</span> React.js + Firebase
                    <span className="mx-2 text-border">|</span>
                    <span className="font-semibold text-foreground">Separate REST Backend:</span> Python + FastAPI + PostgreSQL
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {flagship.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {flagship.technologies.slice(0, 10).map((tech) => (
                      <span
                        key={`${tech.group ?? 't'}-${tech.label}`}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {tech.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{flagship.liveLabel}</span>
                  </a>

                  {flagship.githubUrl && (
                    <a
                      href={flagship.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(flagship)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-muted"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Case Study</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Projects Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {secondary.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="border-b border-border bg-surface p-3.5 sm:p-4">
                <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-border bg-card px-3 py-1.5">
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    {project.liveUrl.replace('https://', '').replace(/\/$/, '')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEnlargedProject(project)}
                    aria-label={`Enlarge ${project.name} screenshot`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setEnlargedProject(project)}
                  aria-label={`View full ${project.name} screenshot`}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-b-lg border border-border bg-background text-left"
                >
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                  />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.label}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {tech.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{project.liveLabel}</span>
                  </a>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-muted"
                  >
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectDetails
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />

      {/* Screenshot Lightbox Modal */}
      <Dialog
        open={enlargedProject !== null}
        onOpenChange={(open) => {
          if (!open) setEnlargedProject(null);
        }}
      >
        <DialogContent className="max-w-5xl border-border bg-card p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg font-bold text-foreground">
              {enlargedProject?.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Application preview screenshot
            </DialogDescription>
          </DialogHeader>
          {enlargedProject && (
            <div className="mt-2 overflow-hidden rounded-lg border border-border bg-surface">
              <img
                src={enlargedProject.screenshot}
                alt={enlargedProject.screenshotAlt}
                width={1280}
                height={800}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

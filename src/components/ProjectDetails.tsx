import { ExternalLink, Github, Info } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ProjectItem } from '@/data/projects';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetails({ project, open, onOpenChange }: ProjectDetailsProps) {
  if (!project) return null;

  const { caseStudy } = project;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border bg-card text-card-foreground p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-bold text-foreground">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {project.summary}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6 text-sm leading-relaxed">
          {/* Screenshot */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <img
              src={project.screenshot}
              alt={project.screenshotAlt}
              width={1280}
              height={800}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>

          {project.reviewerNote && (
            <div className="flex items-start gap-2.5 rounded-lg border border-primary/30 bg-surface p-3.5 text-sm text-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{project.reviewerNote}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source Code</span>
              </a>
            )}
          </div>

          {/* 1. Overview */}
          <div>
            <h3 className="font-heading text-base font-bold text-foreground">1. Project Overview</h3>
            <p className="mt-1.5 text-muted-foreground">{caseStudy.overview}</p>
          </div>

          {/* 2. Problem Statement & 3. Solution */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-4">
              <h3 className="font-heading text-base font-bold text-foreground">2. Problem Statement</h3>
              <p className="mt-1.5 text-muted-foreground">{caseStudy.problemStatement}</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-4">
              <h3 className="font-heading text-base font-bold text-foreground">3. Solution</h3>
              <p className="mt-1.5 text-muted-foreground">{caseStudy.solution}</p>
            </div>
          </div>

          {/* 4. Technology Stack */}
          <div>
            <h3 className="font-heading text-base font-bold text-foreground">4. Technology Stack</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={`${tech.group ?? 'tech'}-${tech.label}`}
                  className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {tech.group ? `${tech.group}: ${tech.label}` : tech.label}
                </span>
              ))}
            </div>
          </div>

          {/* 5. Application Architecture */}
          <div>
            <h3 className="font-heading text-base font-bold text-foreground">5. Application Architecture</h3>
            <p className="mt-1.5 text-muted-foreground">{caseStudy.architectureNote}</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {caseStudy.architectureDiagrams.map((diagram) => (
                <div
                  key={diagram.title}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    {diagram.title}
                  </p>
                  <div className="mt-3 flex flex-col items-center gap-1.5">
                    {diagram.layers.map((layer, idx) => (
                      <div key={layer} className="w-full text-center">
                        <div className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs font-medium text-foreground">
                          {layer}
                        </div>
                        {idx < diagram.layers.length - 1 && (
                          <div className="my-1 font-mono text-xs text-muted-foreground" aria-hidden="true">
                            ↓
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {diagram.footer && (
                    <p className="mt-3 border-t border-border pt-2 text-center font-mono text-xs text-muted-foreground">
                      {diagram.footer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 6 & 7 Customer and Admin Features */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">6. Customer Features</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-muted-foreground">
                {caseStudy.customerFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">7. Admin &amp; Operations</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-muted-foreground">
                {caseStudy.adminFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 8. Auth, 9. Database, 10. Deployment */}
          <div className="space-y-4">
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">
                8. Authentication &amp; Authorization
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-muted-foreground">
                {caseStudy.authAndSecurity.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">9. Database Design</h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-muted-foreground">
                {caseStudy.databaseDesign.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">10. Deployment</h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-muted-foreground">
                {caseStudy.deployment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

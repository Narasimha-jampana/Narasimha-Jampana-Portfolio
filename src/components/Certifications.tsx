import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '@/data/certifications';

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 border-t border-border py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <h2
          className="font-heading font-bold text-foreground"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
        >
          Certifications
        </h2>

        <div className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                    {cert.title}
                  </h3>
                  {cert.issuer && (
                    <p className="font-mono text-xs font-medium text-muted-foreground">
                      {cert.issuer}
                    </p>
                  )}
                </div>
              </div>

              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <span>View Credential</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

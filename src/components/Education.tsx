import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { academicCoursework, educationList } from '@/data/education';

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-border bg-surface/50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <h2
          className="font-heading font-bold text-foreground"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
        >
          Education
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Chronological Timeline */}
          <div className="space-y-4 lg:col-span-7">
            {educationList.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                        {edu.degree}
                      </h3>
                      {edu.specialization && (
                        <p className="mt-0.5 text-sm font-medium text-primary">
                          {edu.specialization}
                        </p>
                      )}
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {edu.institution}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{edu.location}</span>
                      </p>
                    </div>
                  </div>

                  <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-foreground">
                    {edu.timeline}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Coursework */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Academic Coursework
                </h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {academicCoursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

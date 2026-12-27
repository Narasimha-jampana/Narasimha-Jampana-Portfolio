import { skillCategories } from '@/data/skills';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border bg-surface/50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2
              className="font-heading font-bold text-foreground"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              Technical Skills
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Languages, frameworks, databases, and developer tools applied across my projects.
            </p>
          </div>
          <a
            href="#projects"
            className="text-sm font-semibold text-primary hover:underline"
          >
            See skills in Featured Projects →
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                {category.title}
              </h3>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <li
                    key={`${category.title}-${item.name}`}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground sm:text-sm"
                  >
                    {item.name}
                    {item.note && (
                      <span className="ml-1 font-mono text-[11px] text-primary">
                        ({item.note})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

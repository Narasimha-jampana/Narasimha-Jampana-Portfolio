import { profile } from '@/data/profile';

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              className="font-heading font-bold text-foreground"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              About Me
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-muted-foreground lg:col-span-8">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}

            <div className="pt-2">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-foreground">
                Interests
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-lg border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground"
                  >
                    {interest}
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

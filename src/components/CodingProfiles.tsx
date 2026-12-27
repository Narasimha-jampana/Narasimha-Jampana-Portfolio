import { ExternalLink } from 'lucide-react';
import { socialLinks } from '@/data/socialLinks';
import { SocialIcon } from '@/components/SocialIcon';

export function CodingProfiles() {
  const profiles = socialLinks.filter((item) => item.id !== 'email');

  return (
    <section id="profiles" className="scroll-mt-20 border-t border-border bg-surface/50 py-12 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <h2
          className="font-heading font-bold text-foreground"
          style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
        >
          Coding &amp; Professional Profiles
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[44px] items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-200 hover:border-primary/40"
            >
              <div className="flex items-center gap-3">
                <SocialIcon id={item.id} className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground group-hover:text-primary">
                    {item.actionLabel}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';

export function Footer() {
  const year = new Date().getFullYear();
  const githubUrl = socialLinks.find((s) => s.id === 'github')?.url ?? 'https://github.com/Narasimha-Jampana';
  const linkedinUrl =
    socialLinks.find((s) => s.id === 'linkedin')?.url ??
    'https://www.linkedin.com/in/subba-narasimha-reddy-jampana-a059b6343/';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-md border border-border bg-card px-2 font-mono text-xs font-semibold text-primary">
            {profile.initials}
          </span>
          <div className="text-sm">
            <p className="font-heading font-bold text-foreground">{profile.fullName}</p>
            <p className="text-xs text-muted-foreground">
              {profile.role} • © {year}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-primary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-primary"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

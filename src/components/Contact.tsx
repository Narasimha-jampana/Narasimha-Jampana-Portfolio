import { useRef, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const githubUrl =
    socialLinks.find((s) => s.id === 'github')?.url ?? 'https://github.com/Narasimha-Jampana';
  const linkedinUrl =
    socialLinks.find((s) => s.id === 'linkedin')?.url ??
    'https://www.linkedin.com/in/subba-narasimha-reddy-jampana-a059b6343/';

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2500);
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2500);
        return;
      }
    } catch {
      // Fall through to manual selection fallback
    }

    setCopyState('manual');
    setTimeout(() => {
      emailInputRef.current?.focus();
      emailInputRef.current?.select();
    }, 0);
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border bg-surface/50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10">
          <div className="max-w-2xl">
            <h2
              className="font-heading font-bold text-foreground"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              {profile.contactHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {profile.contactSubtext}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground">
            <span className="inline-flex items-center gap-2 font-mono break-all">
              <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{profile.email}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          </div>

          {copyState === 'manual' && (
            <div className="mt-4 max-w-sm">
              <label htmlFor="manual-email-copy" className="block text-xs text-muted-foreground">
                Clipboard is unavailable in this browser context. Copy manually:
              </label>
              <input
                id="manual-email-copy"
                ref={emailInputRef}
                type="text"
                readOnly
                value={profile.email}
                onFocus={(e) => e.target.select()}
                className="mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground"
              />
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {copyState === 'copied' ? (
                <>
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

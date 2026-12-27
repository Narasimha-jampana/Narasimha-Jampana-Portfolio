import { ArrowRight, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';
import { SocialIcon } from '@/components/SocialIcon';
import { ResumeDownload } from '@/components/ResumeDownload';

export function Hero() {
  const heroProfiles = socialLinks.filter((item) => item.id !== 'email');

  return (
    <section
      id="home"
      className="scroll-mt-20 border-b border-border bg-background py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column (~60%) */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1
            className="mt-4 font-heading font-extrabold tracking-tight text-foreground"
            style={{ fontSize: 'clamp(2.125rem, 4.2vw, 3.625rem)', lineHeight: 1.08 }}
          >
            {profile.fullName}
          </h1>

          <p
            className="mt-2.5 font-heading font-bold text-primary"
            style={{ fontSize: 'clamp(1.2rem, 2vw, 1.5rem)' }}
          >
            {profile.role}
          </p>

          <p className="mt-1.5 font-mono text-xs font-medium text-muted-foreground sm:text-sm">
            {profile.primaryStack.join(' • ')}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            {profile.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary-hover"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <ResumeDownload
              label="Download Resume"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-muted"
            />

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-primary transition-colors duration-200 hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Profile Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {heroProfiles.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-primary"
              >
                <SocialIcon id={link.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Column (~40%): Portrait */}
        <div className="order-1 flex justify-start lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="w-44 overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-sm sm:w-56 lg:w-full lg:max-w-[340px]">
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-surface">
              <img
                src={profile.portraitPath}
                alt={profile.portraitAlt}
                width={340}
                height={340}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

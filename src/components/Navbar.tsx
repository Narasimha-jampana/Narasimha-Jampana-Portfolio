import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ResumeDownload } from '@/components/ResumeDownload';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const githubUrl =
    socialLinks.find((s) => s.id === 'github')?.url ?? 'https://github.com/Narasimha-Jampana';

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 12);

      const headerOffset = 140;
      const scrollPosition = scrollY + headerOffset;

      // If near the bottom of the page, highlight Contact
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveSection('contact');
        return;
      }

      let current = 'home';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('hashchange', updateActiveFromScroll);
    updateActiveFromScroll();

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('hashchange', updateActiveFromScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm transition-shadow duration-200 ${
        isScrolled ? 'border-b border-border shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        {/* Left: SNRJ Monogram + Short Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 font-heading text-base font-bold tracking-tight text-foreground"
          aria-label="Subba Narasimha Reddy Jampana Home"
        >
          <span className="inline-flex h-8 items-center rounded-md border border-border bg-card px-2 font-mono text-xs font-semibold text-primary">
            {profile.initials}
          </span>
          <span className="hidden lg:inline text-sm font-semibold text-foreground">
            {profile.shortName}
          </span>
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative px-2.5 lg:px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                  active
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle, GitHub, Download Resume */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub Profile"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors duration-200 hover:bg-muted"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <ResumeDownload
            label="Resume"
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary-hover"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-border bg-background px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    active
                      ? 'bg-muted text-primary font-semibold'
                      : 'text-foreground hover:bg-muted/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
            <ResumeDownload
              label="Download Resume"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            />
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

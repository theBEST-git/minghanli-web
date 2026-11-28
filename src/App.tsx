import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { profile } from './data/profile';

function ThemeToggle() {
  const [dark, setDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark'),
  );

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((prev) => !prev)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E5E3DD] text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413] dark:border-[#262623] dark:text-[#9A9891] dark:hover:border-[#F2F1ED]/30 dark:hover:text-[#F2F1ED]"
    >
      {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
    </button>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Top Navigation */}
      <header className="mx-auto flex max-w-[660px] items-center justify-between px-6 pt-10 pb-8 sm:pt-14">
        <a
          href="#"
          className="font-mono text-xs tracking-tight text-[#6B6963] transition-colors hover:text-[#141413] dark:text-[#8E8C85] dark:hover:text-[#F2F1ED]"
        >
          {profile.domain}
        </a>

        <nav className="flex items-center gap-5">
          <a
            href="#startup"
            className="text-xs text-[#6B6963] transition-colors hover:text-[#141413] dark:text-[#8E8C85] dark:hover:text-[#F2F1ED]"
          >
            Startup
          </a>
          <a
            href="#education"
            className="text-xs text-[#6B6963] transition-colors hover:text-[#141413] dark:text-[#8E8C85] dark:hover:text-[#F2F1ED]"
          >
            Education
          </a>
          <a
            href="#connect"
            className="text-xs text-[#6B6963] transition-colors hover:text-[#141413] dark:text-[#8E8C85] dark:hover:text-[#F2F1ED]"
          >
            Connect
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main className="mx-auto max-w-[660px] px-6 pb-24">
        {/* Hero / Intro */}
        <section className="animate-fade-up pt-6 pb-14 sm:pt-10 sm:pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A7872] dark:text-[#8A8881]">
            {profile.headline}
          </p>

          <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight text-[#141413] sm:text-6xl dark:text-[#F5F4F0]">
            {profile.name}
          </h1>

          <div className="mt-6 space-y-3.5 text-[15.5px] leading-[1.7] text-[#4A4945] dark:text-[#AEACA5]">
            {profile.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-1.5 font-medium text-[#141413] underline decoration-[#D3D1CA] underline-offset-4 transition-colors hover:decoration-[#141413] dark:text-[#F2F1ED] dark:decoration-[#3A3935] dark:hover:decoration-[#F2F1ED]"
            >
              Get in touch
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="text-[#D3D1CA] dark:text-[#2E2D2A]">·</span>
            <span className="font-mono text-xs text-[#7A7872] dark:text-[#8A8881]">
              {profile.location}
            </span>
          </div>
        </section>

        {/* Featured Centerpiece: Startup */}
        <section id="startup" className="animate-fade-up delay-1 scroll-mt-10 pb-16">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A7872] dark:text-[#8A8881]">
              Currently Building
            </h2>
            <span className="font-mono text-[11px] text-[#7A7872] dark:text-[#8A8881]">
              {profile.startup.period}
            </span>
          </div>

          <article className="group relative overflow-hidden rounded-2xl border border-[#E5E3DD] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#CFCBC2] sm:p-8 dark:border-[#232320] dark:bg-[#131311] dark:shadow-none dark:hover:border-[#35342F]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  {profile.startup.status}
                </div>

                <h3 className="mt-4 font-serif text-3xl tracking-tight text-[#141413] sm:text-4xl dark:text-[#F5F4F0]">
                  {profile.startup.name}
                </h3>
              </div>

              <span className="font-mono text-xs text-[#7A7872] dark:text-[#8A8881]">
                {profile.startup.role}
              </span>
            </div>

            <p className="mt-3 text-[16px] font-medium leading-snug text-[#252422] dark:text-[#E5E3DC]">
              {profile.startup.tagline}
            </p>

            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5B57] dark:text-[#9E9C95]">
              {profile.startup.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFECE6] pt-5 dark:border-[#20201D]">
              <div className="flex flex-wrap gap-2">
                {profile.startup.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#F4F2EC] px-2.5 py-1 font-mono text-[11px] text-[#5C5B57] dark:bg-[#1C1C19] dark:text-[#A19F98]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {profile.startup.url && (
                <a
                  href={profile.startup.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-85 dark:bg-[#F2F1ED] dark:text-[#0C0C0B]"
                >
                  {profile.startup.ctaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        </section>

        {/* Education */}
        <section id="education" className="animate-fade-up delay-2 scroll-mt-10 pb-16">
          <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A7872] dark:text-[#8A8881]">
            Education
          </h2>

          <div className="divide-y divide-[#EAE8E2] border-y border-[#EAE8E2] dark:divide-[#21211E] dark:border-[#21211E]">
            {profile.education.map((edu, idx) => (
              <div key={idx} className="py-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-[15.5px] font-medium text-[#141413] dark:text-[#F2F1ED]">
                    {edu.school}
                  </h3>
                  <span className="font-mono text-xs text-[#7A7872] dark:text-[#8A8881]">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-[#5C5B57] dark:text-[#9E9C95]">
                  <span>{edu.degree}</span>
                  {edu.location && (
                    <>
                      <span className="text-[#D3D1CA] dark:text-[#33322E]">·</span>
                      <span>{edu.location}</span>
                    </>
                  )}
                </div>

                {edu.notes && (
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6C66] dark:text-[#8B8982]">
                    {edu.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Socials & Connect */}
        <section id="connect" className="animate-fade-up delay-3 scroll-mt-10 pb-12">
          <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A7872] dark:text-[#8A8881]">
            Connect
          </h2>

          <div className="divide-y divide-[#EAE8E2] border-y border-[#EAE8E2] dark:divide-[#21211E] dark:border-[#21211E]">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3.5 text-sm transition-colors"
              >
                <span className="font-medium text-[#141413] dark:text-[#F2F1ED]">
                  {social.label}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#7A7872] transition-colors group-hover:text-[#141413] dark:text-[#8A8881] dark:group-hover:text-[#F2F1ED]">
                  {social.handle}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}

            <div className="flex items-center justify-between py-3.5 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-medium text-[#141413] transition-opacity hover:opacity-75 dark:text-[#F2F1ED]"
              >
                <Mail className="h-3.5 w-3.5 text-[#7A7872] dark:text-[#8A8881]" />
                Email
              </a>

              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-xs text-[#7A7872] transition-colors hover:text-[#141413] dark:text-[#8A8881] dark:hover:text-[#F2F1ED]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-[#E5E3DD] px-2 font-mono text-[11px] text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413] dark:border-[#262623] dark:text-[#9A9891] dark:hover:border-[#F2F1ED]/30 dark:hover:text-[#F2F1ED]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex items-center justify-between pt-8 font-mono text-[11px] text-[#8A8881] dark:text-[#6E6C66]">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.domain}</span>
        </footer>
      </main>
    </div>
  );
}

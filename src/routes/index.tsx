import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Eye,
  Gauge,
  Github,
  Globe,
  Instagram,
  Layers,
  LayoutTemplate,
  Mail,
  Menu,
  Send,
  Server,
  Sparkle,
  Terminal,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { contactInfo, content, heroTech, site, techStack, type Lang } from "@/lib/site-content";
import { ContactDialog, DiscordIcon, copyEmail } from "@/components/contact-dialog";
import { getDiscordAvatar } from "@/lib/discord.functions";
import fallbackAvatar from "@/assets/yassin-avatar.jpg.asset.json";
import mtaPreview from "@/assets/project-mta-server.webp";
import pustovalovPreview from "@/assets/project-pustovalov.webp";

const title = "ياسين — مطور ويب Full Stack";
const description =
  "الموقع الشخصي لياسين: أبني تطبيقات ويب سريعة، حديثة، وقابلة للتوسع. تعرّف على الخدمات والأعمال والباقات وتواصل معي.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const serviceIcons: LucideIcon[] = [Code2, Server, Database, LayoutTemplate, Gauge, Wrench];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function smoothScrollTo(id: string) {
  const cleanId = id.replace(/^#/, "");
  if (cleanId === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(cleanId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title: heading, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal className="mb-12 text-center md:mb-16">
      <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">{heading}</h2>
      {lead ? <p className="mx-auto mt-4 max-w-2xl text-base leading-loose text-muted-foreground md:text-lg">{lead}</p> : null}
    </Reveal>
  );
}

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-border bg-background/60 px-3 py-1 font-latin text-xs text-muted-foreground">
      {children}
    </span>
  );
}

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div
        className={`marquee-track flex w-max ${reverse ? "animate-marquee-reverse [animation-delay:-30s]" : "animate-marquee [animation-delay:-12s]"}`}
      >
        {[...items, ...items].map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-6 pe-6 text-lg text-muted-foreground md:text-2xl">
            {item}
            <Sparkle className="size-4 shrink-0 text-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Avatar({ className }: { className: string }) {
  const fetchAvatar = useServerFn(getDiscordAvatar);
  const { data } = useQuery({
    queryKey: ["discord-avatar"],
    queryFn: () => fetchAvatar(),
    staleTime: 5 * 60 * 1000,
  });
  const [failed, setFailed] = useState(false);
  const src = data?.url && !failed ? data.url : fallbackAvatar.url;
  return (
    <img
      src={src}
      alt={site.name}
      width={160}
      height={160}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}

const socialCls =
  "flex size-11 items-center justify-center rounded-full border-2 border-background bg-foreground text-background shadow-hard transition-transform hover:-translate-y-0.5";
const footerBtnCls =
  "inline-flex items-center gap-2 rounded-full border-2 border-background bg-foreground px-6 py-3 font-semibold text-background shadow-hard transition-transform hover:-translate-y-0.5";
const footerLinkCls = "font-semibold underline-offset-4 hover:underline";

function Index() {
  const [lang, setLang] = useState<Lang>("ar");
  const t = content[lang];
  const isRtl = lang === "ar";
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Projects state
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Contact form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formDiscord, setFormDiscord] = useState("");
  const [formType, setFormType] = useState("website");
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openContact = () => setContactOpen(true);

  const projectImages: Record<string, string | null> = {
    mta: mtaPreview,
    pustovalov: pustovalovPreview,
    verlo: null,
  };

  const projectTechMap: Record<string, string[]> = {
    mta: ["React", "TypeScript", "Tailwind CSS", "Discord OAuth"],
    pustovalov: ["Next.js", "TypeScript", "Tailwind CSS", "Live API"],
    verlo: ["React", "Node.js", "PostgreSQL", "Discord Bot"],
  };

  const filteredProjects =
    activeFilter === "all"
      ? t.projects.items
      : t.projects.items.filter((item) => item.categories.includes(activeFilter));

  const selectedProject = t.projects.items.find((p) => p.id === selectedProjectId) ?? null;

  const handleChoosePackage = (pkgName: string, projectType: string) => {
    setSelectedPackage(pkgName);
    setFormType(projectType);
    setFormSubject(isRtl ? `طلب باقة: ${pkgName}` : `Package inquiry: ${pkgName}`);
    smoothScrollTo("contact-form");
  };

  const handleCopyText = async (text: string, successMsg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(successMsg);
    } catch {
      toast.error(t.toasts.copyFailed);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formName.trim()) {
      setFormError(t.contact.errors.name);
      return;
    }
    if (!formEmail.trim() || !formEmail.includes("@")) {
      setFormError(t.contact.errors.email);
      return;
    }
    if (formMessage.trim().length < 10) {
      setFormError(t.contact.errors.message);
      return;
    }

    const typeLabel = t.contact.types.find((tp) => tp.id === formType)?.label ?? formType;
    const lines = [
      `📌 ${t.contact.summaryHeading}`,
      `• ${t.contact.name}: ${formName.trim()}`,
      `• ${t.contact.email}: ${formEmail.trim()}`,
      `• ${t.contact.discord}: ${formDiscord.trim() || t.contact.notSpecified}`,
      `• ${t.contact.type}: ${typeLabel}`,
      ...(selectedPackage ? [`• ${t.contact.packageLabel}: ${selectedPackage}`] : []),
      ...(formSubject.trim() ? [`• ${t.contact.subject}: ${formSubject.trim()}`] : []),
      `• ${t.contact.message}:\n${formMessage.trim()}`,
    ];
    setSubmittedSummary(lines.join("\n"));
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Scroll Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent">
        <div
          className="h-full bg-primary shadow-[0_0_12px_hsl(var(--primary))] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navbar */}
      <header className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4">
        <nav className="flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-border bg-card/80 py-2 ps-5 pe-2 backdrop-blur-xl">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("top");
            }}
            className="shrink-0 text-xl font-bold"
          >
            {t.name}
            <span className="text-primary">.</span>
          </a>

          <ul className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollTo(link.href);
                  }}
                  className="transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              aria-label={t.nav.switchLabel}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1.5 font-latin text-xs font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Globe className="size-3.5 text-primary" />
              {t.nav.switchShort}
            </button>

            <button
              type="button"
              onClick={openContact}
              className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              {t.nav.cta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={t.nav.menu}
              className="flex size-9 items-center justify-center rounded-full border border-border bg-background/70 text-foreground md:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen ? (
          <div className="mt-2 w-full max-w-4xl rounded-3xl border border-border bg-card/95 p-4 backdrop-blur-xl md:hidden">
            <ul className="flex flex-col gap-2 text-sm">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      smoothScrollTo(link.href);
                    }}
                    className="block rounded-2xl px-4 py-2.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="bg-hero relative px-4 pt-40 pb-20 text-center md:pt-56 md:pb-28">
          <span className="inline-block rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background">
            {t.hero.badge}
          </span>
          <h1 className="mx-auto mt-10 max-w-5xl font-display text-5xl font-bold leading-[1.25] sm:text-6xl md:text-8xl md:leading-[1.2]">
            {t.hero.titleBefore}
            <span className="text-primary">{t.hero.titleHighlight}</span>
            {t.hero.titleAfter}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-loose text-muted-foreground">
            {t.hero.lead}
            <br />
            {t.hero.sub}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("projects");
              }}
              className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
            >
              {t.hero.ctaWork}
              <DirArrow className="size-5" />
            </a>
            <a
              href="#contact-form"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("contact-form");
              }}
              className="inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 font-semibold text-background transition-transform hover:scale-105"
            >
              {t.hero.ctaContact}
            </a>
          </div>
          <ul className="mx-auto mt-16 flex max-w-3xl flex-wrap justify-center gap-x-10 gap-y-6 font-latin text-xl font-semibold tracking-widest text-muted-foreground md:text-2xl">
            {heroTech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <div className="space-y-6 border-y border-border py-10">
          <Marquee items={t.marqueeOne} />
          <Marquee items={t.marqueeTwo} reverse />
        </div>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          <Reveal className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="rounded-3xl border border-border bg-card p-8 text-center transition-all hover:border-primary/40 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.3)]">
              <div className="relative mx-auto w-fit">
                <Avatar className="size-40 rounded-full ring-4 ring-primary/30" />
                <span className="absolute -bottom-2 start-1/2 translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  {t.about.available}
                </span>
              </div>
              <h3 className="mt-8 text-3xl font-bold">{t.name}</h3>
              <p className="mt-2 font-latin text-muted-foreground">{t.role}</p>
              <a
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo("contact-form");
                }}
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                {t.about.cta}
              </a>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-8 transition-all hover:border-primary/40">
              <p className="text-xl leading-loose md:text-2xl md:leading-loose">{t.about.text}</p>

              {/* Live Terminal Card */}
              <div dir="ltr" className="overflow-hidden rounded-2xl border border-border bg-background/90 font-latin text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-border bg-card/80 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-red-500/80" />
                    <span className="size-2.5 rounded-full bg-yellow-500/80" />
                    <span className="size-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Terminal className="size-3.5 text-primary" />
                    {t.about.terminalCaption}
                  </span>
                </div>
                <div className="space-y-1.5 p-4 text-left text-muted-foreground">
                  <p>
                    <span className="text-primary">$</span> whoami
                  </p>
                  <p className="text-foreground">→ {t.name} — Full-Stack Web Developer</p>
                  <p>
                    <span className="text-primary">$</span> stack --core
                  </p>
                  <p className="text-primary">→ ["React", "Next.js", "TypeScript", "Node.js", "Python", "SQL"]</p>
                  <p>
                    <span className="text-primary">$</span> status --availability
                  </p>
                  <p className="text-emerald-400">● Online & Ready to build your next project</p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {t.about.highlights.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-border bg-background/60 p-4 text-center">
                    <dt className="text-2xl font-bold text-primary">{item.value}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length] ?? Code2;
              return (
                <Reveal key={service.title} delay={i * 70}>
                  <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.35)]">
                    <span className="absolute -top-4 end-4 font-latin text-8xl font-bold text-foreground/5">
                      {pad(i + 1)}
                    </span>
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-7" />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold">{service.title}</h3>
                    <p className="mt-3 leading-loose text-muted-foreground">{service.text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Projects Showcase */}
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.lead} />

          {/* Filter Tabs */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {t.projects.filters.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    active
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, i) => {
              const imgSrc = projectImages[project.id];
              const techs = projectTechMap[project.id] ?? ["React", "TypeScript"];
              return (
                <Reveal key={project.id} delay={i * 90}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_0_35px_-10px_hsl(var(--primary)/0.35)]">
                    {/* Browser Mockup Frame */}
                    <div className="border-b border-border bg-background/90">
                      <div dir="ltr" className="flex items-center justify-between border-b border-border/70 px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2.5 rounded-full bg-red-500/70" />
                          <span className="size-2.5 rounded-full bg-yellow-500/70" />
                          <span className="size-2.5 rounded-full bg-green-500/70" />
                        </div>
                        <span className="rounded-full bg-card px-3 py-0.5 font-latin text-[11px] text-muted-foreground">
                          {project.url}
                        </span>
                        <span className="w-6" />
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20">
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary/20 via-card to-background p-6 text-center">
                            <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-glow">
                              <Layers className="size-7" />
                            </div>
                            <p className="mt-3 font-latin text-lg font-bold tracking-wide text-foreground">VERLO TECH</p>
                            <p className="mt-1 text-xs text-muted-foreground">Community & SaaS Dashboard</p>
                          </div>
                        )}
                        <span className="absolute top-3 start-3 rounded-full border border-border bg-background/85 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-md">
                          {project.kind}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="text-xl font-bold transition-colors group-hover:text-primary">{project.title}</h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {techs.map((tech) => (
                            <Tag key={tech}>{tech}</Tag>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                      >
                        <Eye className="size-4" />
                        {t.projects.preview}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mx-auto max-w-4xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />
          <ol className="relative space-y-6 border-s border-border ps-8">
            {t.process.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 50}>
                <li className="relative rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40 md:p-8">
                  <span className="absolute top-8 -start-[2.9rem] flex size-7 items-center justify-center rounded-full bg-primary font-latin text-xs font-bold text-primary-foreground">
                    {pad(i + 1)}
                  </span>
                  <p className="text-sm text-primary">{step.lead}</p>
                  <h3 className="mt-1 text-2xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-loose text-muted-foreground">{step.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {step.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Packages */}
        <section id="packages" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.packages.eyebrow} title={t.packages.title} lead={t.packages.lead} />
          <div className="grid gap-6 lg:grid-cols-3">
            {t.packages.items.map((pkg, i) => {
              const isPopular = pkg.id === "pro";
              return (
                <Reveal key={pkg.id} delay={i * 90}>
                  <div
                    className={`relative flex h-full flex-col justify-between rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                      isPopular
                        ? "border-primary bg-card shadow-[0_0_40px_-12px_hsl(var(--primary)/0.45)]"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    {isPopular ? (
                      <span className="absolute -top-3.5 start-6 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                        {t.packages.popular}
                      </span>
                    ) : null}

                    <div>
                      <h3 className="text-2xl font-bold">{pkg.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{pkg.tagline}</p>

                      <div className="my-6 rounded-2xl border border-border bg-background/70 p-4">
                        <p className="text-xs text-muted-foreground">{t.packages.priceLabel}</p>
                        <p className="mt-1 text-lg font-bold text-primary">{t.packages.price}</p>
                      </div>

                      <ul className="space-y-3.5 text-sm">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                              <Check className="size-3.5" />
                            </span>
                            <span className="text-foreground/90">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChoosePackage(pkg.name, pkg.projectType)}
                      className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                        isPopular
                          ? "bg-primary text-primary-foreground shadow-glow"
                          : "border border-border bg-background text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {t.packages.choose}
                      <DirArrow className="size-4" />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Tech */}
        <section id="tech" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.tech.eyebrow} title={t.tech.title} />
          <Reveal>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-2xl border border-border bg-card px-4 py-6 text-center font-latin text-lg font-semibold transition-all hover:-translate-y-1 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_25px_-10px_hsl(var(--primary)/0.4)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <div className="space-y-4">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={item.q} delay={idx * 60}>
                  <div
                    className={`overflow-hidden rounded-3xl border transition-colors ${
                      isOpen ? "border-primary/60 bg-card" : "border-border bg-card/70 hover:border-primary/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-6 text-start"
                    >
                      <span className="text-lg font-bold">{item.q}</span>
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-transform duration-300 ${
                          isOpen ? "rotate-180 border-primary bg-primary text-primary-foreground" : ""
                        }`}
                      >
                        <ChevronDown className="size-4" />
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="border-t border-border/60 px-6 pt-4 pb-6 leading-loose text-muted-foreground">
                        {item.a}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Contact Form & Cards */}
        <section id="contact-form" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} />

          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            {/* Form Side */}
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {selectedPackage ? (
                  <div className="flex items-center justify-between rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm">
                    <span>
                      {t.contact.packageLabel}: <strong className="text-primary">{selectedPackage}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPackage(null)}
                      className="text-xs text-muted-foreground underline hover:text-foreground"
                    >
                      {t.contact.clearPackage}
                    </button>
                  </div>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">{t.contact.name}</label>
                    <input
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={t.contact.namePh}
                      className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">{t.contact.email}</label>
                    <input
                      type="email"
                      dir="ltr"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder={t.contact.emailPh}
                      className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 font-latin text-sm outline-none transition-colors focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    {t.contact.discord} <span className="text-xs text-muted-foreground">{t.contact.optional}</span>
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={formDiscord}
                    onChange={(e) => setFormDiscord(e.target.value)}
                    placeholder={t.contact.discordPh}
                    className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 font-latin text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium">{t.contact.type}</label>
                  <div className="flex flex-wrap gap-2">
                    {t.contact.types.map((tp) => {
                      const active = formType === tp.id;
                      return (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() => setFormType(tp.id)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                            active
                              ? "bg-primary text-primary-foreground shadow-glow"
                              : "border border-border bg-background/70 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                          }`}
                        >
                          {tp.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">{t.contact.subject}</label>
                  <input
                    type="text"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder={t.contact.subjectPh}
                    className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">{t.contact.message}</label>
                  <textarea
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder={t.contact.messagePh}
                    className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>

                {formError ? <p className="text-sm font-medium text-red-400">{formError}</p> : null}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-glow transition-transform hover:scale-[1.01]"
                >
                  <Send className="size-4" />
                  {t.contact.submit}
                </button>
              </form>

              {submittedSummary ? (
                <div className="mt-6 rounded-2xl border border-primary/50 bg-primary/10 p-5">
                  <p className="font-bold text-primary">{t.contact.summaryTitle}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.contact.summaryDesc}</p>
                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-background/90 p-3 text-xs leading-relaxed">
                    {submittedSummary}
                  </pre>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyText(submittedSummary, t.toasts.summaryCopied)}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
                    >
                      <Copy className="size-3.5" />
                      {t.contact.copySummary}
                    </button>
                    <a
                      href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(formSubject || t.contact.summaryHeading)}&body=${encodeURIComponent(submittedSummary)}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-bold text-foreground hover:border-primary"
                    >
                      <Mail className="size-3.5" />
                      {t.contact.openMail}
                    </a>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Cards Side */}
            <div className="flex flex-col justify-between gap-5">
              {/* Discord Highlight Card */}
              <div className="rounded-3xl border-2 border-primary/70 bg-card p-6 shadow-[0_0_35px_-12px_hsl(var(--primary)/0.45)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                      <DiscordIcon className="size-6" />
                    </div>
                    <div>
                      <h3 className="font-bold">{t.contact.discordCard}</h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
                        {t.contact.discordStatus}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyText(contactInfo.discordUser, t.toasts.discordCopied)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary"
                  >
                    <Copy className="size-3.5" />
                    {t.contact.copy}
                  </button>
                </div>
                <p dir="ltr" className="mt-4 font-latin text-xl font-bold text-primary">
                  @{contactInfo.discordUser}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t.contact.discordNote}</p>
                <a
                  href={contactInfo.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  {t.contact.discordCta}
                  <ExternalLink className="size-4" />
                </a>
              </div>

              {/* Email Card */}
              <div className="rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Mail className="size-6" />
                    </div>
                    <div>
                      <h3 className="font-bold">{t.contact.emailCard}</h3>
                      <p className="text-xs text-muted-foreground">{t.contact.emailNote}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary"
                  >
                    <Copy className="size-3.5" />
                    {t.contact.copy}
                  </button>
                </div>
                <a
                  href={`mailto:${contactInfo.email}`}
                  dir="ltr"
                  className="mt-4 block break-all font-latin text-base font-semibold text-foreground hover:text-primary"
                >
                  {contactInfo.email}
                </a>
              </div>

              {/* Server Card */}
              <div className="rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Sparkle className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-bold">{t.contact.serverCard}</h3>
                    <p className="text-xs text-muted-foreground">{t.contact.serverNote}</p>
                  </div>
                </div>
                <a
                  href={contactInfo.serverUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary"
                >
                  {t.contact.serverCta}
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="mt-12 scroll-mt-28">
        <div className="rounded-t-[2.5rem] bg-primary px-4 pt-16 pb-12 text-primary-foreground md:rounded-t-[4rem] md:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium">{t.footer.ready}</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-[1.4] md:text-7xl md:leading-[1.4]">
              {t.footer.title}
            </h2>
            <p className="mt-4 text-lg leading-loose">{t.footer.text}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => smoothScrollTo("contact-form")}
                className={footerBtnCls}
              >
                {t.footer.start}
                <DirArrow className="size-4" />
              </button>
              <button type="button" onClick={openContact} className={footerBtnCls}>
                {t.footer.hello}
              </button>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-12 md:mt-24 md:grid-cols-3">
            <div>
              <p className="text-2xl font-bold">{t.name}.</p>
              <p className="mt-4 max-w-xs leading-loose text-primary-foreground/80">{t.footer.blurb}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                <li>
                  <a href={contactInfo.discordUrl} target="_blank" rel="noreferrer" aria-label={t.aria.discord} className={socialCls}>
                    <DiscordIcon className="size-5" />
                  </a>
                </li>
                <li>
                  <a href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" aria-label={t.aria.instagram} className={socialCls}>
                    <Instagram className="size-5" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contactInfo.email}`} aria-label={t.aria.email} className={socialCls}>
                    <Mail className="size-5" />
                  </a>
                </li>
                {contactInfo.githubUrl ? (
                  <li>
                    <a href={contactInfo.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialCls}>
                      <Github className="size-5" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>

            <nav aria-label={t.footer.navTitle}>
              <p className="text-sm text-primary-foreground/70">{t.footer.navTitle}</p>
              <ul className="mt-5 space-y-4">
                {t.nav.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollTo(link.href);
                      }}
                      className={footerLinkCls}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-sm text-primary-foreground/70">{t.footer.contactTitle}</p>
              <ul className="mt-5 space-y-4">
                <li className="flex items-center gap-2">
                  <a href={`mailto:${contactInfo.email}`} dir="ltr" className={`min-w-0 break-all font-latin ${footerLinkCls}`}>
                    {contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t.dialog.copyEmail}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-primary-foreground/15"
                  >
                    <Copy className="size-4" />
                  </button>
                </li>
                <li>
                  <a href={contactInfo.discordUrl} target="_blank" rel="noreferrer" className={footerLinkCls}>
                    {t.footer.discord} <span dir="ltr" className="font-latin">{contactInfo.discordUser}</span>
                  </a>
                </li>
                <li>
                  <a href={contactInfo.serverUrl} target="_blank" rel="noreferrer" className={footerLinkCls}>
                    {t.footer.server} <span dir="ltr" className="font-latin">{contactInfo.serverName}</span>
                  </a>
                </li>
                <li>
                  <a href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" className={footerLinkCls}>
                    {t.footer.instagram} <span dir="ltr" className="font-latin">{contactInfo.instagramHandle}</span>
                  </a>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => smoothScrollTo("top")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-5 py-2 text-sm font-semibold text-foreground transition-transform hover:scale-105"
              >
                {t.footer.top}
                <ArrowUp className="size-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="bg-background px-4 py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {t.name}. {t.footer.rights}
        </div>
      </footer>

      {/* Floating Discord Button */}
      <button
        type="button"
        onClick={openContact}
        aria-label={t.aria.quickContact}
        className="fixed bottom-5 left-5 z-40 flex size-14 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-glow ring-4 ring-primary/25 transition-transform hover:scale-110"
      >
        <DiscordIcon className="size-7" />
      </button>

      {/* Project Preview Modal */}
      {selectedProject ? (
        <div
          onClick={() => setSelectedProjectId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  {selectedProject.kind}
                </span>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={t.aria.close}
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>

            {projectImages[selectedProject.id] ? (
              <div className="mt-6 overflow-hidden rounded-2xl border border-border">
                <img
                  src={projectImages[selectedProject.id]!}
                  alt={selectedProject.title}
                  className="max-h-[420px] w-full object-cover object-top"
                />
              </div>
            ) : null}

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-sm font-bold text-primary">{t.projects.overviewTitle}</h4>
                <p className="mt-2 leading-loose text-muted-foreground">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-primary">{t.projects.featuresTitle}</h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-primary">{t.projects.techTitle}</h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(projectTechMap[selectedProject.id] ?? ["React", "TypeScript"]).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  const titleText = selectedProject.title;
                  setSelectedProjectId(null);
                  setFormSubject(isRtl ? `طلب مشروع مشابه لـ: ${titleText}` : `Request similar to: ${titleText}`);
                  smoothScrollTo("contact-form");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                {t.projects.discuss}
                <DirArrow className="size-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  );
}

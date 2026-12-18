import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Code2,
  Copy,
  Github,
  Database,
  Gauge,
  LayoutTemplate,
  Instagram,
  Mail,
  Server,
  Sparkle,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import {
  contactInfo,
  footerBlurb,
  heroTech,
  highlights,
  marqueeOne,
  marqueeTwo,
  navLinks,
  services,
  site,
  steps,
  techStack,
} from "@/lib/site-content";
import { ContactDialog, DiscordIcon, copyEmail } from "@/components/contact-dialog";
import { getDiscordAvatar } from "@/lib/discord.functions";
import fallbackAvatar from "@/assets/yassin-avatar.jpg.asset.json";

const title = "ياسين — مطور ويب Full Stack";
const description =
  "الموقع الشخصي لياسين: أبني تطبيقات ويب سريعة، حديثة، وقابلة للتوسع. تعرّف على الخدمات وطريقة العمل وتواصل معي.";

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

function SectionHeading({ eyebrow, title: heading }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12 text-center md:mb-16">
      <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">{heading}</h2>
    </div>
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
        {items.map((item) => (
          <span key={item} className="flex items-center gap-6 pe-6 text-lg text-muted-foreground md:text-2xl">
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
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav className="flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border border-border bg-card/70 py-2 ps-6 pe-2 backdrop-blur-xl">
          <a href="#top" className="shrink-0 text-xl font-bold">
            {site.name}
            <span className="text-primary">.</span>
          </a>
          <ul className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={openContact}
            className="shrink-0 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            لنتحدث 👋
          </button>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="bg-hero relative px-4 pt-40 pb-20 text-center md:pt-56 md:pb-28">
          <span className="inline-block rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background">
            {site.badge}
          </span>
          <h1 className="mx-auto mt-10 max-w-5xl font-display text-5xl font-bold leading-[1.25] sm:text-6xl md:text-8xl md:leading-[1.2]">
            أبني تطبيقات ويب <span className="text-primary">سريعة</span>، حديثة، وقابلة للتوسع.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-loose text-muted-foreground">
            {site.heroLead}
            <br />
            {site.heroSub}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
            >
              مشاهدة الخدمات
              <ArrowLeft className="size-5" />
            </a>
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 font-semibold text-background transition-transform hover:scale-105"
            >
              تواصل معي
            </button>
          </div>
          <ul className="mx-auto mt-16 flex max-w-3xl flex-wrap justify-center gap-x-10 gap-y-6 font-latin text-xl font-semibold tracking-widest text-muted-foreground md:text-2xl">
            {heroTech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <div className="space-y-6 border-y border-border py-10">
          <Marquee items={marqueeOne} />
          <Marquee items={marqueeTwo} reverse />
        </div>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow="نبذة عني" title="حلول رقمية شاملة" />
          <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="rounded-3xl border border-border bg-card p-8 text-center">
              <div className="relative mx-auto w-fit">
                <Avatar className="size-40 rounded-full ring-4 ring-primary/30" />
                <span className="absolute -bottom-2 start-1/2 translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  متاح
                </span>
              </div>
              <h3 className="mt-8 text-3xl font-bold">{site.name}</h3>
              <p className="mt-2 font-latin text-muted-foreground">{site.role}</p>
              <a
                href="#contact"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                لنعمل معاً
              </a>
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-border bg-card p-8">
              <p className="text-2xl leading-loose md:text-3xl md:leading-loose">{site.about}</p>
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {highlights.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-border bg-background/60 p-4 text-center">
                    <dt className="text-2xl font-bold text-primary">{item.value}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow="الخدمات" title="خبرات تصنع الفارق" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length] ?? Code2;
              return (
                <article
                  key={service.title}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/50"
                >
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
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mx-auto max-w-4xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow="المنهجية" title="كيف أعمل" />
          <ol className="relative space-y-6 border-s border-border ps-8">
            {steps.map((step, i) => (
              <li key={step.title} className="relative rounded-3xl border border-border bg-card p-6 md:p-8">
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
            ))}
          </ol>
        </section>

        {/* Tech */}
        <section id="tech" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 md:py-32">
          <SectionHeading eyebrow="الأدوات واللغات" title="التقنيات المستخدمة" />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-2xl border border-border bg-card px-4 py-6 text-center font-latin text-lg font-semibold transition-colors hover:border-primary/50 hover:text-primary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="mt-12 scroll-mt-28">
        <div className="rounded-t-[2.5rem] bg-primary px-4 pt-16 pb-12 text-primary-foreground md:rounded-t-[4rem] md:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium">مستعد للبداية؟</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-[1.4] md:text-7xl md:leading-[1.4]">
              لنبني شيئاً مختلفاً
            </h2>
            <p className="mt-4 text-lg leading-loose">
              لديك مشروع أو فكرة أو تريد أن تقول مرحباً؟ يسعدني التواصل.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button type="button" onClick={openContact} className={footerBtnCls}>
                ابدأ مشروعاً
                <ArrowLeft className="size-4" />
              </button>
              <button type="button" onClick={openContact} className={footerBtnCls}>
                قل مرحباً
              </button>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-12 md:mt-24 md:grid-cols-3">
            <div>
              <p className="text-2xl font-bold">{site.name}.</p>
              <p className="mt-4 max-w-xs leading-loose text-primary-foreground/80">{footerBlurb}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                <li>
                  <a href={contactInfo.discordUrl} target="_blank" rel="noreferrer" aria-label="ديسكورد" className={socialCls}>
                    <DiscordIcon className="size-5" />
                  </a>
                </li>
                <li>
                  <a href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" aria-label="إنستغرام" className={socialCls}>
                    <Instagram className="size-5" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contactInfo.email}`} aria-label="البريد الإلكتروني" className={socialCls}>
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

            <nav aria-label="التصفح">
              <p className="text-sm text-primary-foreground/70">التصفح</p>
              <ul className="mt-5 space-y-4">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={footerLinkCls}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-sm text-primary-foreground/70">تواصل معي</p>
              <ul className="mt-5 space-y-4">
                <li className="flex items-center gap-2">
                  <a href={`mailto:${contactInfo.email}`} dir="ltr" className={`min-w-0 break-all font-latin ${footerLinkCls}`}>
                    {contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="نسخ البريد الإلكتروني"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-primary-foreground/15"
                  >
                    <Copy className="size-4" />
                  </button>
                </li>
                <li>
                  <a href={contactInfo.discordUrl} target="_blank" rel="noreferrer" className={footerLinkCls}>
                    ديسكورد: <span dir="ltr" className="font-latin">{contactInfo.discordUser}</span>
                  </a>
                </li>
                <li>
                  <a href={contactInfo.serverUrl} target="_blank" rel="noreferrer" className={footerLinkCls}>
                    سيرفر <span dir="ltr" className="font-latin">{contactInfo.serverName}</span>
                  </a>
                </li>
                <li>
                  <a href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" className={footerLinkCls}>
                    إنستغرام: <span dir="ltr" className="font-latin">{contactInfo.instagramHandle}</span>
                  </a>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-5 py-2 text-sm font-semibold text-foreground transition-transform hover:scale-105"
              >
                الأعلى
                <ArrowUp className="size-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="bg-background px-4 py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.
        </div>
      </footer>

      <button
        type="button"
        onClick={openContact}
        aria-label="تواصل سريع"
        className="fixed bottom-5 left-5 z-40 flex size-14 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-glow ring-4 ring-primary/25 transition-transform hover:scale-110"
      >
        <DiscordIcon className="size-7" />
      </button>

      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  );
}

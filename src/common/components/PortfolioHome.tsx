"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { copy, Locale, projects } from "@/src/common/data/portfolio";

const technologies = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    group: "Backend",
    items: [".NET", "Nest.js", "REST APIs", "Go", "PostgreSQL"],
  },
  {
    group: "Mobile",
    items: ["Kotlin Multiplatform", "Flutter", "React Native"],
  },
  {
    group: "Tools",
    items: ["Git", "Docker", "Supabase", "Prisma", "Entity Framework"],
  },
];

export default function PortfolioHome() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = copy[locale];
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <main className="overflow-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-40" />
      <header className="container-shell relative z-20 flex items-center justify-between py-5 border-b border-white/[0.07]">
        <Link href="/" className="text-sm font-bold tracking-tight">
          LI ANTHONY<span className="lime">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {t.nav.map((item, i) => (
            <a
              key={item}
              className="nav-link"
              href={["#about", "#work", "#experience", "#contact"][i]}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocale(locale === "en" ? "es" : "en")}
            className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white"
            aria-label="Change language"
          >
            <Globe2 size={14} />
            <span>{locale.toUpperCase()}</span>
          </button>
          <a
            href="mailto:li.3108gomezgonzalez@gmail.com"
            className="hidden sm:inline-flex btn-ghost !py-2.5"
          >
            {t.contactCta}
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <section className="container-shell relative min-h-[760px] md:min-h-[820px] flex items-center py-24">
        <div className="hero-orb" />
        <div className="absolute right-[12%] top-[24%] hidden lg:block">
          <motion.div
            animate={reduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
            className="w-64 h-64 rounded-full border border-lime-300/15 relative"
          >
            <div className="absolute inset-5 rounded-full border border-lime-300/10" />
            <div className="absolute top-[-4px] left-1/2 w-2 h-2 rounded-full bg-lime-300 shadow-[0_0_24px_5px_rgba(182,243,107,.6)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Code2 size={42} className="text-lime-200/70" />
            </div>
          </motion.div>
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10 max-w-4xl"
        >
          <motion.div className="eyebrow mb-8">{t.heroKicker}</motion.div>
          <motion.h1 className="display-title max-w-5xl">
            {t.heroLine1}
            <br />
            <span className="text-white/55">{t.heroLine2}</span>
            <br />
            <span className="lime">{t.heroLine3}</span>
          </motion.h1>
          <motion.p className="mt-9 max-w-xl text-base md:text-lg leading-8 text-gray-400">
            {t.heroDescription}
          </motion.p>
          <motion.div className="flex flex-wrap gap-3 mt-9">
            <a className="btn-primary" href="#work">
              {t.workCta}
              <ArrowUpRight size={16} />
            </a>
            <a className="btn-ghost" href="#contact">
              {t.contactCta}
              <ArrowRight size={15} />
            </a>
          </motion.div>
          <motion.div className="mt-20 flex items-center gap-3 text-xs text-gray-500">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10">
              <ArrowDown size={13} />
            </span>
            {t.scroll}
          </motion.div>
        </motion.div>
        <div className="absolute bottom-9 right-0 hidden md:block text-right">
          <div className="eyebrow justify-end">{t.availability}</div>
          <p className="mt-2 text-xs text-gray-500">Remote · Worldwide</p>
        </div>
      </section>

      <section
        id="about"
        className="container-shell section-pad border-t border-white/[0.07]"
      >
        <div className="grid md:grid-cols-[.8fr_1.2fr] gap-12 md:gap-24">
          <div>
            <div className="eyebrow">{t.introKicker}</div>
            <div className="mt-5 text-xs text-gray-500 font-mono">
              01 / PROFILE
            </div>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="section-title">{t.introTitle}</h2>
            <p className="mt-8 text-lg leading-8 text-gray-400">
              {t.introBody}
            </p>
            <p className="mt-5 text-sm leading-7 text-gray-500">
              {t.introNote}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="pill">Product thinking</span>
              <span className="pill">Interface engineering</span>
              <span className="pill">Full stack</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="work"
        className="section-pad border-y border-white/[0.07] bg-white/[0.015]"
      >
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow">{t.projectsKicker}</div>
              <h2 className="section-title mt-5 max-w-2xl">
                {t.projectsTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-gray-500">
              {t.projectsBody}
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            {projects.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className={`project-card surface rounded-2xl overflow-hidden group ${index === 0 ? "lg:col-span-2" : ""}`}
              >
                <Link
                  href={`/projects/${project.slug}?lang=${locale}`}
                  className={`block ${index === 0 ? "md:grid md:grid-cols-[1.05fr_.95fr]" : ""}`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#171d27] ${index === 0 ? "min-h-[280px] md:min-h-[390px]" : "h-[245px]"}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} product preview`}
                      className="project-image absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090b10]/70 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 pill bg-black/45 backdrop-blur-md">
                      {project.status[locale]}
                    </span>
                    <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/25 backdrop-blur">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div
                    className={`p-6 md:p-8 flex flex-col justify-between ${index === 0 ? "md:min-h-[390px]" : "min-h-[235px]"}`}
                  >
                    <div>
                      <div className="text-[10px] uppercase tracking-[.16em] text-gray-500 font-mono">
                        {project.kind[locale]}
                      </div>
                      <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
                        {project.name}
                      </h3>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400">
                        {project.summary[locale]}
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span key={item} className="pill">
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="text-link">
                        {t.viewCase}
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="container-shell section-pad">
        <div className="grid md:grid-cols-[.8fr_1.2fr] gap-12 md:gap-24">
          <div>
            <div className="eyebrow">{t.experienceKicker}</div>
            <div className="mt-5 text-xs text-gray-500 font-mono">
              02 / CAREER
            </div>
          </div>
          <div>
            <h2 className="section-title">{t.experienceTitle}</h2>
            <p className="mt-6 text-sm leading-7 text-gray-500 max-w-xl">
              {t.experienceBody}
            </p>
            <div className="mt-10 space-y-0">
              <div className="border-t border-white/10 py-7 grid sm:grid-cols-[1fr_1.4fr] gap-3">
                <div>
                  <div className="text-xl font-semibold">{t.exp1Role}</div>
                  <div className="text-xs text-gray-500 mt-2">
                    {t.exp1Company}
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-7">{t.exp1Body}</p>
              </div>
              <div className="border-t border-white/10 py-7 grid sm:grid-cols-[1fr_1.4fr] gap-3">
                <div>
                  <div className="text-xl font-semibold">{t.exp2Role}</div>
                  <div className="text-xs text-gray-500 mt-2">
                    {t.exp2Company}
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-7">{t.exp2Body}</p>
              </div>
              <div className="border-t border-white/10 py-7 grid sm:grid-cols-[1fr_1.4fr] gap-3">
                <div>
                  <div className="text-xl font-semibold">
                    {locale === "en"
                      ? "Computer Science Engineering"
                      : "Ingeniería en Ciencias Informáticas"}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    UCI · {locale === "en" ? "Education" : "Formación"}
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-7">
                  {locale === "en"
                    ? "University studies alongside hands-on software development experience."
                    : "Formación universitaria que continúa en paralelo a la experiencia práctica en desarrollo de software."}
                </p>
              </div>
              <div className="border-t border-white/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-white/[0.015]">
        <div className="container-shell">
          <div className="eyebrow">{t.stackKicker}</div>
          <h2 className="section-title mt-5 max-w-3xl">{t.stackTitle}</h2>
          <p className="mt-5 text-sm text-gray-500">{t.stackBody}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-12">
            {technologies.map((group, i) => (
              <motion.div
                key={group.group}
                whileHover={{ y: -5 }}
                className="surface rounded-xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{group.group}</span>
                  <span className="text-xs font-mono text-lime-300">
                    0{i + 1}
                  </span>
                </div>
                <div className="mt-6 space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="container-shell section-pad">
        <div className="surface relative overflow-hidden rounded-3xl p-8 md:p-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-lime-300/10 blur-3xl" />
          <div className="relative max-w-3xl">
            <div className="eyebrow">{t.contactKicker}</div>
            <h2 className="section-title mt-6">{t.contactTitle}</h2>
            <p className="mt-6 max-w-xl text-sm md:text-base leading-8 text-gray-400">
              {t.contactBody}
            </p>
            <a
              href="mailto:li.3108gomezgonzalez@gmail.com"
              className="btn-primary mt-9"
            >
              {t.email}
              <Mail size={15} />
            </a>
            <div className="flex gap-4 mt-10 text-gray-400">
              <a
                aria-label="GitHub"
                href="https://github.com/lianthonygg"
                target="_blank"
                rel="noreferrer"
                className="hover:text-lime-300"
              >
                <Github size={19} />
              </a>
              <a
                aria-label="LinkedIn"
                href="https://www.linkedin.com/in/lianthonygg"
                target="_blank"
                rel="noreferrer"
                className="hover:text-lime-300"
              >
                <Linkedin size={19} />
              </a>
              <a
                aria-label="Fluqore"
                href="https://www.fluqore.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-lime-300"
              >
                <Globe2 size={19} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className="container-shell border-t border-white/[0.07] py-7 flex flex-col sm:flex-row gap-3 justify-between text-xs text-gray-600">
        <span>© {new Date().getFullYear()} Li Anthony Gómez</span>
        <span>{t.footer}</span>
        <span>EN / ES</span>
      </footer>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Globe2 } from "lucide-react";
import { Locale, projects } from "@/src/common/data/portfolio";

export default function ProjectCaseStudy({ slug }: { slug: string }) {
  const project = projects.find(item => item.slug === slug)!;
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("lang") === "es") setLocale("es");
  }, []);

  const t = {
    back: locale === "en" ? "Back to portfolio" : "Volver al portafolio",
    challenge: locale === "en" ? "The challenge" : "El reto",
    solution: locale === "en" ? "The solution" : "La solución",
    capabilities: locale === "en" ? "Product capabilities" : "Qué incluye",
    architecture: locale === "en" ? "Engineering & architecture" : "Ingeniería y arquitectura",
    stack: locale === "en" ? "Technology" : "Tecnologías",
    status: locale === "en" ? "Project status" : "Estado del proyecto",
    open: locale === "en" ? "Open live product" : "Visitar producto",
    owner: locale === "en" ? "Project type" : "Tipo de proyecto"
  };

  return (
    <main className="min-h-screen">
      <header className="container-shell flex items-center justify-between py-6 border-b border-white/[0.07]">
        <Link href="/" className="text-sm font-bold tracking-tight">LI ANTHONY<span className="lime">.</span></Link>
        <div className="flex items-center gap-4">
          <button onClick={() => setLocale(locale === "en" ? "es" : "en")} className="flex items-center gap-2 text-xs text-gray-300"><Globe2 size={14}/>{locale.toUpperCase()}</button>
          <Link href="/" className="text-xs text-gray-400 hover:text-lime-300">{t.back}</Link>
        </div>
      </header>

      <section className="container-shell pt-16 md:pt-24 pb-14">
        <div className="eyebrow">{project.kind[locale]}</div>
        <div className="flex flex-wrap items-center gap-3 mt-5">
          <h1 className="display-title !text-[clamp(3rem,8vw,6.8rem)]">{project.name}<span className="lime">.</span></h1>
        </div>
        <div className="flex flex-wrap gap-2 mt-7">
          <span className="pill">{project.status[locale]}</span>
          <span className="pill">{project.ownership[locale]}</span>
        </div>
        <p className="mt-8 max-w-3xl text-xl md:text-2xl leading-relaxed text-gray-300">{project.summary[locale]}</p>
      </section>

      <section className="container-shell">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#151922]">
          <img src={project.image} alt={`${project.name} interface preview`} className="w-full max-h-[620px] object-cover"/>
        </div>
      </section>

      <section className="container-shell grid md:grid-cols-[.7fr_1.3fr] gap-10 md:gap-24 section-pad">
        <div className="space-y-3">
          <div className="eyebrow">{t.challenge}</div>
          <p className="text-xs text-gray-600 font-mono">01 / CONTEXT</p>
        </div>
        <div className="detail-copy"><p>{project.challenge[locale]}</p></div>
        <div className="space-y-3">
          <div className="eyebrow">{t.solution}</div>
          <p className="text-xs text-gray-600 font-mono">02 / APPROACH</p>
        </div>
        <div className="detail-copy"><p>{project.solution[locale]}</p></div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.015]">
        <div className="container-shell section-pad grid md:grid-cols-[.7fr_1.3fr] gap-10 md:gap-24">
          <div><div className="eyebrow">{t.capabilities}</div><p className="text-xs text-gray-600 font-mono mt-3">03 / FEATURES</p></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {project.features[locale].map((feature, index) => (
              <div key={feature} className="surface rounded-xl p-5">
                <div className="flex items-center justify-between text-lime-300"><Check size={17}/><span className="text-[10px] font-mono text-gray-600">0{index+1}</span></div>
                <p className="mt-6 text-sm leading-6 text-gray-200">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell section-pad grid md:grid-cols-[.7fr_1.3fr] gap-10 md:gap-24">
        <div><div className="eyebrow">{t.architecture}</div><p className="text-xs text-gray-600 font-mono mt-3">04 / UNDER THE HOOD</p></div>
        <div>
          <p className="text-base leading-8 text-gray-300">{project.architecture[locale]}</p>
          <div className="mt-8 flex flex-wrap gap-2">{project.stack.map(item => <span className="pill" key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section className="container-shell pb-24">
        <div className="surface rounded-2xl p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div><div className="eyebrow">{t.status}</div><p className="mt-3 text-2xl font-semibold">{project.status[locale]}</p><p className="mt-2 text-sm text-gray-500">{project.ownership[locale]}</p></div>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary">{t.open}<ArrowUpRight size={15}/></a>}
        </div>
        <div className="mt-10"><Link href="/" className="text-link"><ArrowLeft size={15}/>{t.back}</Link></div>
      </section>
    </main>
  );
}

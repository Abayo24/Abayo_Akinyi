"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, Github, X, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 8;

// Most-used technologies first, so the filter row shows the most useful ones.
const techCounts = projects
  .flatMap((p) => p.tech)
  .reduce((counts, t) => counts.set(t, (counts.get(t) ?? 0) + 1), new Map<string, number>());
const topTech = Array.from(techCounts.keys())
  .sort((a, b) => techCounts.get(b)! - techCounts.get(a)!)
  .slice(0, 8);

export function Projects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const [active, setActive] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = !filter || p.tech.includes(filter);
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  const collapsed = !showAll && !query && !filter && filtered.length > INITIAL_COUNT;
  const visible = collapsed ? filtered.slice(0, INITIAL_COUNT) : filtered;

  return (
    <section id="projects" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index="03"
        title="Featured"
        title2="projects"
        description="A selection of products I've designed and built end-to-end — from live client websites to SaaS platforms and mobile apps for the Kenyan market."
      />

      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-mist-600" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            className="w-full glass rounded-full py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-mist-600 outline-none focus-visible:border-signal-400/60"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter(null)}
            className={cn(
              "font-mono text-xs px-3 py-1.5 rounded-full border transition-colors",
              !filter ? "bg-signal-500 text-white border-signal-500" : "border-white/10 text-mist-400 hover:text-white"
            )}
          >
            All
          </button>
          {topTech.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t === filter ? null : t)}
              className={cn(
                "font-mono text-xs px-3 py-1.5 rounded-full border transition-colors",
                filter === t ? "bg-signal-500 text-white border-signal-500" : "border-white/10 text-mist-400 hover:text-white"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {visible.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            className="group glass rounded-3xl overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-ink-800">
              <Image
                src={`/images/projects/${p.slug}.jpg`}
                alt={`${p.title} preview`}
                fill
                sizes="(min-width: 1152px) 524px, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display text-xl text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-mist-400 leading-relaxed flex-1">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.slice(0, 4).map((t) => (
                  <span key={t} className="font-mono text-[10px] px-2 py-1 rounded bg-white/[0.05] text-mist-400">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-signal-400 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-mist-400 hover:text-white transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" /> Code
                  </a>
                )}
                <button
                  onClick={() => setActive(p)}
                  className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-signal-400 hover:text-signal-300 transition-colors"
                >
                  Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {collapsed && (
        <div className="mt-10 flex justify-center">
          <Button variant="secondary" onClick={() => setShowAll(true)}>
            Show all {projects.length} projects
          </Button>
        </div>
      )}

      {filtered.length === 0 && (
        <p className="text-center text-mist-500 py-16">No projects match that search.</p>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto glass rounded-3xl p-8"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-display text-2xl md:text-3xl text-white">{active.title}</h3>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close case study"
                  className="h-9 w-9 shrink-0 flex items-center justify-center rounded-full border border-white/10 text-mist-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
                <Image
                  src={`/images/projects/${active.slug}.jpg`}
                  alt={`${active.title} preview`}
                  fill
                  sizes="(min-width: 672px) 608px, 100vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {active.tech.map((t) => (
                  <span key={t} className="font-mono text-[10px] px-2 py-1 rounded bg-white/[0.05] text-mist-300">
                    {t}
                  </span>
                ))}
              </div>

              <dl className="mt-8 space-y-6">
                {[
                  ["Problem", active.problem],
                  ["Solution", active.solution],
                  ["Challenges", active.challenges],
                  ["Results", active.results],
                ].map(([label, value]) => (
                  <div key={label as string}>
                    <dt className="eyebrow">{label}</dt>
                    <dd className="mt-1.5 text-mist-200 leading-relaxed">{value}</dd>
                  </div>
                ))}
                <div>
                  <dt className="eyebrow">Features</dt>
                  <dd className="mt-2 grid sm:grid-cols-2 gap-2">
                    {active.features.map((f) => (
                      <div key={f} className="text-sm text-mist-300 flex gap-2">
                        <span className="text-signal-400">—</span> {f}
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex gap-3">
                {active.demo && (
                  <Button onClick={() => window.open(active.demo, "_blank")}>
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </Button>
                )}
                <Button variant="secondary" onClick={() => setActive(null)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

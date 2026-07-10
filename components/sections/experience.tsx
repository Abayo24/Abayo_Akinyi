"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index="04"
        title="Where I've"
        title2="worked"
        description="Roles that shaped how I think about shipping software — from agile attachments to freelance client work."
      />

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.company + job.duration}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className={`relative flex flex-col md:flex-row gap-6 md:gap-10 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="absolute left-4 md:left-1/2 top-1.5 h-3 w-3 rounded-full bg-signal-400 ring-4 ring-ink-900 -translate-x-1/2 z-10" />
              <div className="md:w-1/2 pl-12 md:pl-0" />
              <div className={`md:w-1/2 pl-12 ${i % 2 === 1 ? "md:pl-10" : "md:pr-10 md:text-right"}`}>
                <div className="glass rounded-2xl p-6 inline-block w-full text-left">
                  <span className="font-mono text-xs text-signal-400">{job.duration}</span>
                  <h3 className="font-display text-xl text-white mt-1.5">{job.role}</h3>
                  <p className="text-sm text-mist-500">{job.company} · {job.location}</p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((pt) => (
                      <li key={pt} className="text-sm text-mist-300 leading-relaxed flex gap-2">
                        <span className="text-signal-400 shrink-0">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

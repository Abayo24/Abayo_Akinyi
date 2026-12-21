"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, GraduationCap, Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Counter } from "@/components/counter";
import { profile, experience, education } from "@/lib/data";

const timeline = [
  {
    type: "education",
    title: education.degree,
    place: education.school,
    duration: education.duration,
    detail: education.coursework,
  },
  ...experience
    .slice()
    .reverse()
    .map((e) => ({
      type: "work",
      title: e.role,
      place: e.company,
      duration: e.duration,
      detail: e.points[0],
    })),
].reverse();

const stats = [
  { value: profile.yearsExperience, suffix: "+", label: "Years experience" },
  { value: 8, suffix: "+", label: "Products shipped" },
  { value: 13, suffix: "", label: "Certifications" },
  { value: 100, suffix: "%", label: "Client-focused" },
];

export function About() {
  return (
    <section id="about" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading index="01" title="About" title2="the engineer" />

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative mb-8 aspect-[4/5] max-w-md overflow-hidden rounded-3xl border border-white/10"
          >
            <Image
              src="/images/abayo-portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 480px) 448px, 100vw"
              className="object-cover object-bottom"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-mist-200 text-base md:text-lg leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-mist-400 leading-relaxed"
          >
            What keeps me at the keyboard is watching a real business problem
            — a retailer losing track of stock, a church that needs an easier
            way to reach its members, women who can&apos;t find a court to play
            on — turn into software people actually use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 grid grid-cols-2 gap-6"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5">
                <div className="font-display text-3xl md:text-4xl text-white">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs font-mono text-mist-500 uppercase tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10"
          >
            <a
              href="/resume.pdf"
              download
              className={buttonVariants({ className: "w-full sm:w-auto" })}
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-3">
          <ol className="relative border-l border-white/10 ml-3">
            {timeline.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="mb-10 ml-6 last:mb-0"
              >
                <span
                  className={`absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-ink-900 ${
                    item.type === "education" ? "bg-white" : "bg-signal-500"
                  }`}
                >
                  {item.type === "education" ? (
                    <GraduationCap className="h-2.5 w-2.5 text-ink-900" />
                  ) : (
                    <Briefcase className="h-2.5 w-2.5 text-white" />
                  )}
                </span>
                <div className="font-mono text-xs text-signal-400 mb-1">{item.duration}</div>
                <h3 className="font-display text-lg text-white">{item.title}</h3>
                <p className="text-sm text-mist-500">{item.place}</p>
                <p className="mt-1.5 text-sm text-mist-400 leading-relaxed">{item.detail}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

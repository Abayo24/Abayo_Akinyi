"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database, Cloud, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/data";

const icons = [Code2, Server, Database, Cloud, Wrench];
const proficiency = [92, 78, 74, 68, 85];

export function Skills() {
  return (
    <section id="skills" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index="02"
        title="Skills &"
        title2="tooling"
        description="The stack I reach for most — chosen for reliability, speed of iteration, and fit for the Kenyan market I build for."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass glass-hover rounded-2xl p-6 group"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-signal-500/10 border border-signal-500/20 flex items-center justify-center text-signal-400 group-hover:bg-signal-500/20 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg text-white">{group.label}</h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-mist-200"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-[11px] font-mono text-mist-600 mb-1.5">
                  <span>Depth</span>
                  <span>{proficiency[i % proficiency.length]}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${proficiency[i % proficiency.length]}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-signal-600 to-signal-400"
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

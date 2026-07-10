"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading index="05" title="Certifications &" title2="learning" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: (i % 6) * 0.05 }}
            className="glass glass-hover rounded-2xl p-5 flex items-start gap-4"
          >
            <div className="h-10 w-10 rounded-xl bg-signal-500/10 border border-signal-500/20 flex items-center justify-center text-signal-400 shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white leading-snug">{c.name}</h3>
              <p className="text-xs text-mist-500 mt-1 font-mono">{c.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

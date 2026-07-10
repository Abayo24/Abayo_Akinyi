"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const next = () => {
    setDir(1);
    setIndex((i) => (i + 1) % testimonials.length);
  };
  const prev = () => {
    setDir(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  const t = testimonials[index];

  return (
    <section id="testimonials" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index="06"
        title="What clients"
        title2="say"
        description="Sample feedback illustrating the working style clients can expect — swap in real quotes as they come in."
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="glass rounded-3xl p-8 md:p-12 min-h-[260px] flex flex-col justify-center overflow-hidden">
          <Quote className="h-8 w-8 text-signal-500/40 mb-4" />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -dir * 40 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display text-xl md:text-2xl text-white leading-snug">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6">
                <p className="text-sm font-medium text-white">{t.name}</p>
                <p className="text-xs text-mist-500 font-mono">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="h-10 w-10 flex items-center justify-center rounded-full glass glass-hover text-mist-300 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-signal-400" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="h-10 w-10 flex items-center justify-center rounded-full glass glass-hover text-mist-300 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

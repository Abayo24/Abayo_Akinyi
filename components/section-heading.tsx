"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  index,
  title,
  title2,
  description,
}: {
  index: string;
  title: string;
  title2?: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 md:mb-20 max-w-2xl"
    >
      <span className="eyebrow">{`// ${index}`}</span>
      <h2 className="mt-3 font-display text-3xl md:text-5xl font-medium tracking-tight text-white">
        {title} {title2 && <span className="text-mist-400">{title2}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-mist-400 text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

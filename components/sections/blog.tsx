"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { posts } from "@/lib/data";

export function Blog() {
  return (
    <section id="blog" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index="07"
        title="Writing &"
        title2="notes"
        description="Occasional notes on what I'm building and learning — mostly Kenyan fintech integrations and frontend craft."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <motion.a
            key={post.slug}
            href={`#blog`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group glass glass-hover rounded-3xl overflow-hidden flex flex-col"
          >
            <div className="h-36 bg-gradient-to-br from-signal-900 via-ink-800 to-ink-900 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-white/20 group-hover:text-white/30 transition-colors">
                {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display text-lg text-white leading-snug group-hover:text-signal-400 transition-colors">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-mist-400 leading-relaxed flex-1">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-mist-500 font-mono">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {post.readMinutes} min read
                </span>
                <ArrowUpRight className="h-4 w-4 text-mist-500 group-hover:text-signal-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

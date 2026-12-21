"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/data";
import { formatDate, posts, readMinutes } from "@/lib/posts";

const MotionLink = motion.create(Link);

export function Blog() {
  return (
    <section id="blog" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index={testimonials.length > 0 ? "07" : "06"}
        title="Writing &"
        title2="notes"
        description="Occasional notes on what I'm building and learning — mostly M-Pesa integrations and frontend craft."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <MotionLink
            key={post.slug}
            href={`/blog/${post.slug}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group glass glass-hover rounded-3xl overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[1200/630] overflow-hidden bg-ink-800">
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(min-width: 1152px) 340px, (min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display text-lg text-white leading-snug group-hover:text-signal-400 transition-colors">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-mist-400 leading-relaxed flex-1">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-mist-500 font-mono">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {readMinutes(post)} min read
                </span>
                <span className="ml-auto mr-3">{formatDate(post.date)}</span>
                <ArrowUpRight className="h-4 w-4 text-mist-500 group-hover:text-signal-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </MotionLink>
        ))}
      </div>
    </section>
  );
}

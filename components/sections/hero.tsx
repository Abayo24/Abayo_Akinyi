"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

const socials = [
  { href: profile.github, icon: Github, label: "GitHub" },
  { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: profile.x, icon: Twitter, label: "X" },
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-grid-glow"
    >
      {/* ambient background */}
      <div className="absolute inset-0 -z-10 noise-overlay" />
      <motion.div
        style={{ y }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-signal-900/40 blur-[120px] animate-float"
      />
      <motion.div
        style={{ y }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-15%] h-[420px] w-[420px] rounded-full bg-signal-500/10 blur-[100px] animate-float"
      />

      <motion.div style={{ opacity }} className="container-px mx-auto max-w-6xl w-full pt-28 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow flex items-center gap-2"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal-400 animate-pulse" />
          Available for freelance &amp; full-time roles · Nairobi, Kenya
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-display text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight text-white max-w-4xl"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 flex items-center gap-3 font-mono text-signal-400 text-lg md:text-xl"
        >
          <span className="text-mist-600">&gt;</span>
          <span>{profile.role}</span>
          <span className="inline-block w-[2px] h-5 bg-signal-400 animate-blink" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-mist-400 text-base md:text-lg leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button className="w-full sm:w-auto" onClick={() => go("projects")}>
            View Projects
          </Button>
          <Button className="w-full sm:w-auto" onClick={() => go("contact")}>
            Contact Me
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-14 flex items-center gap-4"
        >
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="h-10 w-10 flex items-center justify-center rounded-full glass glass-hover text-mist-400 hover:text-signal-400"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </motion.div>
        </div>

        {/* Large screens only; smaller screens show the portrait in About. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 lg:block"
        >
          <Image
            src="/images/abayo-illustration.jpg"
            alt={`Illustrated portrait of ${profile.name}`}
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 1024px) 340px, 1px"
            className="object-cover object-bottom"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

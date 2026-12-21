"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Command, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  ...(testimonials.length > 0 ? [{ id: "testimonials", label: "Testimonials" }] : []),
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div
        className={cn(
          "container-px mx-auto max-w-6xl flex items-center justify-between rounded-2xl transition-all duration-300",
          scrolled ? "glass !bg-ink-900/85 px-4 py-2.5" : "px-2 py-1"
        )}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            go("hero");
          }}
          className="font-display text-lg font-medium text-white tracking-tight"
        >
          Abayo<span className="text-signal-400">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={cn(
                "relative px-3.5 py-2 text-sm rounded-full transition-colors",
                active === l.id ? "text-white" : "text-mist-400 hover:text-white"
              )}
            >
              {active === l.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{l.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))}
            className="hidden md:flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-mist-400 hover:text-white hover:border-white/20 transition-colors font-mono"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" /> K
          </button>
          {/* {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9 flex items-center justify-center rounded-full border border-white/10 text-mist-400 hover:text-white hover:border-white/20 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )} */}
          <Button size="sm" variant="secondary" className="hidden sm:inline-flex" onClick={() => go("contact")}>
            Contact
          </Button>
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden h-9 w-9 flex items-center justify-center rounded-full border border-white/10 text-white"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink-900/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between container-px py-5">
              <span className="font-display text-lg text-white">Abayo<span className="text-signal-400">.</span></span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="h-9 w-9 flex items-center justify-center rounded-full border border-white/10 text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 container-px mt-8">
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => go(l.id)}
                  className="text-left font-display text-3xl py-2 text-mist-200 hover:text-white transition-colors"
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
            <div className="container-px mt-10">
              <Button onClick={() => go("contact")} className="w-full">
                <Download className="h-4 w-4" /> Resume
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

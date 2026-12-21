"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, FileText, User, Layers, Briefcase, Mail } from "lucide-react";
import { projects } from "@/lib/data";

const navTargets = [
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "experience", label: "Experience", icon: FileText },
  { id: "contact", label: "Contact", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (e.key === "/" && document.activeElement?.tagName === "INPUT") return;
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
    // Article pages don't have the home page sections.
    else window.location.assign(`/#${id}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 backdrop-blur-sm pt-[12vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg glass rounded-2xl overflow-hidden shadow-2xl"
          >
            <Command label="Command palette" className="text-ink-50">
              <div className="flex items-center gap-3 border-b border-white/10 px-4">
                <Search className="h-4 w-4 text-mist-400 shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to a section or project…"
                  className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-mist-600"
                />
                <kbd className="hidden sm:inline-block font-mono text-[10px] text-mist-600 border border-white/10 rounded px-1.5 py-0.5">
                  ESC
                </kbd>
              </div>
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-mist-400">
                  No matches found.
                </Command.Empty>
                <Command.Group heading="Navigate" className="text-[11px] font-mono uppercase tracking-wider text-mist-600 px-2 py-2">
                  {navTargets.map(({ id, label, icon: Icon }) => (
                    <Command.Item
                      key={id}
                      onSelect={() => go(id)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm cursor-pointer aria-selected:bg-signal-500/15 aria-selected:text-white"
                    >
                      <Icon className="h-4 w-4 text-signal-400" />
                      {label}
                      <ArrowRight className="h-3.5 w-3.5 ml-auto text-mist-600" />
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Projects" className="text-[11px] font-mono uppercase tracking-wider text-mist-600 px-2 py-2">
                  {projects.map((p) => (
                    <Command.Item
                      key={p.slug}
                      onSelect={() => go("projects")}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm cursor-pointer aria-selected:bg-signal-500/15 aria-selected:text-white"
                    >
                      <Briefcase className="h-4 w-4 text-signal-400" />
                      {p.title}
                      <ArrowRight className="h-3.5 w-3.5 ml-auto text-mist-600" />
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

const infoItems = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "linkedin.com/in/abayoakinyi", href: profile.linkedin },
  { icon: Github, label: "github.com/Abayo24", href: profile.github },
  { icon: MapPin, label: profile.location, href: undefined },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      throw new Error("Failed");
    }
    setStatus("sent");
  };

  return (
    <section id="contact" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index="08"
        title="Let's build"
        title2="something"
        description="Have a project in mind, or a role you think I'd be a fit for? I usually reply within a day."
      />

      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {infoItems.map(({ icon: Icon, label, href }) => {
            const content = (
              <div className="glass glass-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-signal-500/10 border border-signal-500/20 flex items-center justify-center text-signal-400 shrink-0">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="text-sm text-mist-200">{label}</span>
              </div>
            );
            return href ? (
              <a key={label} href={href} target="_blank" rel="noreferrer" className= "block">
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          className="lg:col-span-3 glass rounded-3xl p-6 md:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="text-xs font-mono text-mist-500 uppercase tracking-wide">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus-visible:border-signal-400/60"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-mono text-mist-500 uppercase tracking-wide">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus-visible:border-signal-400/60"
              />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="text-xs font-mono text-mist-500 uppercase tracking-wide">
              Subject
            </label>
            <input
              id="subject"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="mt-2 w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus-visible:border-signal-400/60"
            />
          </div>
          <div>
            <label htmlFor="message" className="text-xs font-mono text-mist-500 uppercase tracking-wide">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus-visible:border-signal-400/60 resize-none"
            />
          </div>
          <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
            {status === "sent" ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Message sent
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> {status === "sending" ? "Sending…" : "Send Message"}
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

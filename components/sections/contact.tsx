import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { profile, testimonials } from "@/lib/data";

const infoItems = [
  { icon: WhatsAppIcon, label: "Chat on WhatsApp", href: profile.whatsapp },
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "linkedin.com/in/abayoakinyi", href: profile.linkedin },
  { icon: Github, label: "github.com/Abayo24", href: profile.github },
  { icon: MapPin, label: profile.location, href: undefined },
];

export function Contact() {
  return (
    <section id="contact" className="section-pad container-px mx-auto max-w-6xl">
      <SectionHeading
        index={testimonials.length > 0 ? "08" : "07"}
        title="Let's build"
        title2="something"
        description="Have a project in mind, or a role you think I'd be a fit for? I usually reply within a day."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {infoItems.map(({ icon: Icon, label, href }) => {
          const content = (
            <div className="glass glass-hover rounded-2xl p-5 flex items-center gap-4 h-full">
              <div className="h-10 w-10 rounded-xl bg-signal-500/10 border border-signal-500/20 flex items-center justify-center text-signal-400 shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <span className="min-w-0 break-words text-sm text-mist-200">{label}</span>
            </div>
          );
          return href ? (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="block">
              {content}
            </a>
          ) : (
            <div key={label}>{content}</div>
          );
        })}
      </div>
    </section>
  );
}

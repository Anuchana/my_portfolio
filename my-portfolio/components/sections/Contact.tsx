"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import BulbPlug from "@/components/ui/bulb-plug";
import Container from "@/components/ui/container";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import DeferredParticleTitle from "@/components/ui/deferred-particle-title";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { contact } from "@/data/contact";

type Message = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Props = {
  email?: string;
  phone?: string;
  location?: string;
  /** WhatsApp number with country code, e.g. "94771234567". Defaults to `phone`. */
  whatsapp?: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
  /** Send the message yourself (API route, Formspree…). Throw on failure. */
  onSend?: (m: Message) => Promise<void>;
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep";

const field =
  "mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-[15px] text-text placeholder:text-text-muted/60 outline-none transition-colors focus:border-taupe-dark focus:ring-2 focus:ring-taupe-light";

const label =
  "block text-[11px] font-semibold uppercase tracking-[0.14em] text-taupe-dark";

const iconCircle =
  "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-surface text-taupe-dark";

const socialLink =
  "grid h-11 w-11 place-items-center rounded-[14px] bg-text text-on-dark transition-colors " +
  focusRing;

export default function Contact({
  email = contact.email,
  phone = contact.phone,
  location = contact.location,
  whatsapp = contact.whatsapp,
  github = contact.github,
  linkedin = contact.linkedin,
  instagram = contact.instagram,
  onSend,
}: Props = {}) {
  const [on, setOn] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const m = Object.fromEntries(new FormData(form)) as Message;
    setBusy(true);
    setStatus("");
    try {
      if (onSend) {
        await onSend(m);
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(m),
        });
        if (!res.ok) throw new Error("Could not send message");
      }
      form.reset();
      setStatus("Message sent. Thank you!");
      setOn(true);
    } catch {
      setOn(false);
      setStatus("That didn't send. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  // wa.me wants digits only, starting with the country code
  const waNumber = (whatsapp ?? phone).replace(/\D/g, "");
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "Hi! I saw your portfolio and would like to connect.",
  )}`;

  const details: [string, string, string | null, ReactNode][] = [
    ["Email", email, `mailto:${email}`, <Mail key="m" size={18} />],
    ["Phone", phone, `tel:${phone.replace(/\s/g, "")}`, <Phone key="p" size={18} />],
    ["Location", location, null, <MapPin key="l" size={18} />],
  ];

  return (
    <section id="contact" className="section section--alt" data-reveal>
      <Container>
        <div className="flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-taupe-dark">
          Get in touch
          <span className="h-px flex-1 bg-current opacity-25" />
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[5fr_8fr] lg:gap-16">
          <div>
            <DeferredParticleTitle
              text="Let's Connect"
              align="left"
              fontSize={44}
              height={84}
            />
            <p className="mt-5 max-w-[42ch] text-[15.5px] leading-relaxed text-text-muted">
              Have a project, an internship or just an idea? I&apos;d love to hear
              from you.
            </p>

            <ul className="mt-8 space-y-4">
              {details.map(([name, value, href, icon]) => (
                <li key={name} className="flex items-center gap-4">
                  <span className={iconCircle}>{icon}</span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-taupe-dark">
                      {name}
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="text-[15.5px] font-medium text-text transition-colors hover:text-taupe-dark"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-[15.5px] font-medium text-text">
                        {value}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink}
                aria-label="Connect via WhatsApp"
                title="Connect via WhatsApp"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOn(true)}
                className={`${socialLink} hover:bg-[#25D366]`}
              >
                <WhatsAppIcon size={21} />
              </a>
              <a
                href={instagram}
                aria-label="Instagram"
                title="Instagram"
                target="_blank"
                rel="noreferrer"
                className={`${socialLink} hover:bg-[linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]`}
              >
                <InstagramIcon size={21} />
              </a>
              <a
                href={linkedin}
                aria-label="LinkedIn"
                title="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className={`${socialLink} hover:bg-[#0A66C2]`}
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href={github}
                aria-label="GitHub"
                title="GitHub"
                target="_blank"
                rel="noreferrer"
                className={`${socialLink} hover:bg-[#24292f]`}
              >
                <GitHubIcon size={21} />
              </a>
            </div>
          </div>

          <form
            onSubmit={submit}
            onInput={() => {
              setOn(false);
              setStatus("");
            }}
            className="grid content-start gap-5 lg:pt-12"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={label}>
                Full name *
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="John Smith"
                  className={field}
                />
              </label>
              <label className={label}>
                Email address *
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="john@company.com"
                  className={field}
                />
              </label>
            </div>
            <label className={label}>
              Subject
              <input
                name="subject"
                placeholder="Project / Internship / Hello"
                className={field}
              />
            </label>
            <label className={label}>
              Message *
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Tell me about your idea..."
                className={`${field} min-h-[128px] resize-y`}
              />
            </label>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <LiquidMetalButton
                  type="submit"
                  disabled={busy}
                  label={busy ? "Sending…" : "Send message"}
                  size="lg"
                  showArrow
                />
                <p
                  role="status"
                  className="mt-2 min-h-6 text-sm text-text-muted"
                >
                  {status}
                </p>
              </div>
              <div className="w-28 shrink-0 text-text sm:w-32">
                <BulbPlug on={on} />
              </div>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

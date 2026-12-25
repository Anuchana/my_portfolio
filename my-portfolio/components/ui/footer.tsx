"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import Container from "@/components/ui/container";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { navigation } from "@/content/navigation";
import { contact } from "@/data/contact";
import { siteName } from "@/lib/site";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-bg-footer";

const label =
  "text-[11px] font-semibold uppercase tracking-[0.2em] text-taupe-dark";

const socialLink =
  "grid h-11 w-11 place-items-center rounded-[14px] bg-text text-on-dark transition-colors " +
  focusRing;

const quickLinks = [{ label: "Home", href: "/" }, ...navigation.links];

export default function Footer({ year }: { year: number }) {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const waNumber = (contact.whatsapp ?? contact.phone).replace(/\D/g, "");
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "Hi! I saw your portfolio and would like to connect.",
  )}`;

  const socials = [
    {
      label: "Connect via WhatsApp",
      href: waLink,
      hover: "hover:bg-[#25D366]",
      icon: <WhatsAppIcon size={21} />,
    },
    {
      label: "Instagram",
      href: contact.instagram ?? "#",
      hover:
        "hover:bg-[linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]",
      icon: <InstagramIcon size={21} />,
    },
    {
      label: "LinkedIn",
      href: contact.linkedin,
      hover: "hover:bg-[#0A66C2]",
      icon: <LinkedInIcon size={20} />,
    },
    {
      label: "GitHub",
      href: contact.github,
      hover: "hover:bg-[#24292f]",
      icon: <GitHubIcon size={21} />,
    },
  ];

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!email) return;

    const body = `Please keep me updated with project updates, notes, and quick hellos.\n\nMy email: ${email}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      "Stay connected",
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Finish sending in your email app.");
    form.reset();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus(`Copy failed — email is ${contact.email}`);
    }
  }

  return (
    <footer className="border-t border-border bg-bg-footer text-text">
      <Container className="grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-20">
        <div>
          <h2 className="m-0 text-[clamp(32px,4.5vw,46px)] font-medium leading-[1.05] tracking-[-0.04em] text-text">
            Stay{" "}
            <em className="font-display font-normal italic text-taupe-dark">
              Connected
            </em>
          </h2>
          <p className="mt-4 max-w-[38ch] text-[15.5px] leading-relaxed text-text-muted">
            Drop your email for project updates, notes, or a quick hello.
          </p>

          <form onSubmit={subscribe} className="mt-6 max-w-md">
            <div className="flex items-center gap-2 rounded-full border border-border bg-surface p-1.5 pl-5 transition-colors focus-within:border-taupe-dark focus-within:ring-2 focus-within:ring-taupe-light">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Enter your email"
                onInput={() => setStatus("")}
                className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-text placeholder:text-text-muted/60 outline-none"
              />
              <button
                type="submit"
                aria-label="Send email"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-text text-on-dark transition-colors hover:bg-taupe-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-bg-footer"
              >
                <Send size={17} aria-hidden="true" />
              </button>
            </div>
            <p
              role="status"
              className="mt-2 min-h-5 text-sm text-text-muted"
            >
              {status}
            </p>
          </form>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto]">
          <nav aria-label="Footer">
            <h3 className={label}>Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-4 focus-visible:ring-offset-bg-footer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={label}>Contact</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-text-muted">
              <li>{contact.location}</li>
              <li>Open to internships &amp; freelance</li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="font-medium text-text transition-colors hover:text-taupe-dark"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-3 text-sm font-medium text-text underline decoration-taupe underline-offset-4 transition-colors hover:text-taupe-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-4 focus-visible:ring-offset-bg-footer"
            >
              {copied ? "Copied!" : "Copy email"}
            </button>
          </div>

          <div>
            <h3 className={label}>Follow</h3>
            <div className="mt-4 flex flex-nowrap items-center gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target="_blank"
                  rel="noreferrer"
                  className={`${socialLink} ${social.hover}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <BrandLogo className="mt-8 h-10 w-auto text-text" />
          </div>
        </div>
      </Container>

      <div className="border-t border-border bg-bg-footer-deep">
        <Container className="flex flex-col gap-2 py-5 text-[13px] text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteName}. All rights reserved.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="transition-colors hover:text-taupe-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-4 focus-visible:ring-offset-bg-footer-deep"
          >
            {contact.email}
          </a>
        </Container>
      </div>
    </footer>
  );
}

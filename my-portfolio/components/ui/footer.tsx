"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/container";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { navigation } from "@/content/navigation";
import { contact } from "@/data/contact";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-bg-footer";

const label =
  "text-[11px] font-semibold uppercase tracking-[0.2em] text-taupe-dark";

const linkFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-4 focus-visible:ring-offset-bg-footer";

const socialLink =
  "grid h-11 w-11 place-items-center rounded-full bg-text text-on-dark transition-colors " +
  focusRing;

const quickLinks = [{ label: "Home", href: "/" }, ...navigation.links];

export default function Footer({ year }: { year: number }) {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const waNumber = (contact.whatsapp ?? contact.phone).replace(/\D/g, "");
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "Hi! I saw your portfolio and would like to connect.",
  )}`;

  const location = contact.location.replace(/,\s*/g, ", ");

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

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus("");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus(`Copy failed — email is ${contact.email}`);
    }
  }

  return (
    <footer className="border-t border-border bg-bg-footer text-text">
      <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-16">
        <div>
          <h2 className="m-0 text-[clamp(36px,4.8vw,54px)] font-semibold leading-[1.02] tracking-[-0.04em] text-text">
            Stay{" "}
            <em className="font-display font-normal italic tracking-[-0.02em] text-taupe-dark">
              Connected
            </em>
          </h2>
          <p className="mt-4 max-w-[31ch] text-[15.5px] leading-relaxed text-text-muted">
            CSE undergraduate building full-stack projects.
          </p>

          <div className="mt-7 flex flex-nowrap items-center gap-3">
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
        </div>

        <nav aria-label="Footer">
          <h3 className={label}>Quick Links</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-10 gap-y-3.5 sm:gap-x-12">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-[15.5px] text-text transition-colors hover:text-taupe-dark ${linkFocus}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className={label}>Contact</h3>
          <ul className="mt-5 space-y-4 text-[15.5px] text-text-muted">
            <li>{location}</li>
            <li>Open to internships &amp; freelance</li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className={`break-words font-semibold text-text transition-colors hover:text-taupe-dark ${linkFocus}`}
              >
                {contact.email}
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={copyEmail}
            className={`mt-5 rounded-full border border-text/40 px-5 py-2.5 text-sm font-medium text-text transition-colors hover:bg-text hover:text-on-dark ${focusRing}`}
          >
            {copied ? "Copied!" : "Copy email"}
          </button>
          <p role="status" className="sr-only">
            {status}
          </p>
        </div>
      </Container>

      <div className="border-t border-taupe-light/70">
        <Container className="py-5 text-center text-[13px] text-text-muted">
          <p>© {year}. All rights reserved.</p>
        </Container>
      </div>
    </footer>
  );
}

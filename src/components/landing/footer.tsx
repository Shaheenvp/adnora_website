'use client';

import Link from 'next/link';
import { Mail, Phone, ArrowUpRight, FacebookIcon } from 'lucide-react';
import { Logo } from '@/components/logo';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#about',     label: 'About' },
  { href: '#services',  label: 'Services' },
  { href: '#portfolio', label: 'Work' },
  { href: '#blog',      label: 'Blog' },
  { href: '#contact',   label: 'Contact' },
];

const serviceLinks = [
  'Content Marketing',
  'SEO & Web Management',
  'Social Media Strategy',
  'Performance Marketing',
  'Video & Graphics',
  'Lead Generation',
];

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const socials = [
  { href: 'https://www.instagram.com/adnora.in', Icon: InstagramIcon, label: 'Instagram' },
  { href: 'https://www.facebook.com/Adnora-Productions', Icon: FacebookIcon, label: 'Facebook' },
  { href: '#', Icon: LinkedInIcon, label: 'LinkedIn' },
];

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer className="relative border-t border-white/[0.06] overflow-hidden">

      {/* Background watermark */}
      <div
        className="absolute bottom-0 right-0 text-[clamp(80px,14vw,200px)] font-black leading-none select-none pointer-events-none tracking-tight text-white/[0.025] pr-4 pb-2"
        aria-hidden="true"
      >
        ADNORA
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* Top CTA band */}
        {/* <div className="py-16 md:py-20 grid lg:grid-cols-2 gap-10 items-end border-b border-white/[0.06]">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-5">
              Ready to grow?
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05]">
              Every Great Brand{' '}
              <span
                className="pb-1 inline-block"
                style={{
                  background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Starts Here
              </span>
            </h2>
          </div>
          <div className="lg:text-right">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-primary hover:text-primary/75 transition-colors duration-200 group"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </div>
        </div> */}

        {/* 4-column info grid */}
        <div className="py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <Link href="/" aria-label="Adnora Home" className="inline-block">
              <Logo className="h-16" />
            </Link>
            <p className="text-xs text-foreground/35 leading-relaxed max-w-[170px]">
              Crafting Legacies,<br />Not Just Campaigns.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ href, Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group h-8 w-8 rounded-full border border-white/10 hover:border-primary/50 hover:bg-primary/5 flex items-center justify-center transition-all duration-300"
                >
                  <span className="text-foreground/40 group-hover:text-primary transition-colors duration-200"><Icon /></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-foreground/30 uppercase mb-6">
              Navigation
            </p>
            <ul className="space-y-3.5">
              {navLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/50 hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-foreground/30 uppercase mb-6">
              Services
            </p>
            <ul className="space-y-3.5">
              {serviceLinks.map(s => (
                <li key={s}>
                  <Link
                    href="#services"
                    className="text-sm text-foreground/50 hover:text-primary transition-colors duration-200"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-foreground/30 uppercase mb-6">
              Get In Touch
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@adnoraproductions.in"
                  className="flex items-start gap-3 text-sm text-foreground/50 hover:text-primary transition-colors duration-200 group"
                >
                  <Mail className="h-4 w-4 text-primary/50 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  info@adnoraproductions.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+919544453993"
                  className="flex items-center gap-3 text-sm text-foreground/50 hover:text-primary transition-colors duration-200 group"
                >
                  <Phone className="h-4 w-4 text-primary/50 flex-shrink-0" strokeWidth={1.5} />
                  +91 95444 53993
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.06] flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-foreground/25 tracking-wide">
            &copy; {year} Adnora Productions. All rights reserved.
          </p>
          <p className="text-[11px] text-foreground/25 tracking-wide">
            Made with care in Kerala, India
          </p>
        </div>

      </div>
    </footer>
  );
}

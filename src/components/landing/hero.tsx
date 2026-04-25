'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowDown } from 'lucide-react';

export function Hero() {
  const heroRef    = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const line1Ref   = useRef<HTMLHeadingElement>(null);
  const line2Ref   = useRef<HTMLHeadingElement>(null);
  const line3Ref   = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef     = useRef<HTMLDivElement>(null);
  const glowRef    = useRef<HTMLDivElement>(null);
  const dotGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || typeof window === 'undefined') return;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

          // Pre-title slides down
          tl.fromTo(taglineRef.current,
            { opacity: 0, y: -18 },
            { opacity: 1, y: 0, duration: 0.7 },
            0.1
          );

          // "Crafting" — clip reveal from below + letter-spacing collapses inward
          tl.fromTo(line1Ref.current,
            { yPercent: 115, letterSpacing: '0.35em', opacity: 1 },
            { yPercent: 0,   letterSpacing: '0.12em', duration: 1.05 },
            0.35
          );

          // "Digital Legacies" — clip reveal from below
          tl.fromTo(line2Ref.current,
            { yPercent: 115, opacity: 1 },
            { yPercent: 0,   duration: 1.05 },
            0.52
          );

          // Gradient underline draws left → right
          tl.fromTo(underlineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: 'power3.inOut' },
            1.05
          );

          // "Not Just Campaigns" — soft fade up
          tl.fromTo(line3Ref.current,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
            0.78
          );

          // Subtitle — fade up
          tl.fromTo(subtitleRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
            1.0
          );

          // CTA — scale pop
          tl.fromTo(ctaRef.current,
            { opacity: 0, scale: 0.86 },
            { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' },
            1.2
          );
        }, heroRef);

        // Mouse-parallax: glow + dot grid drift with cursor
        const onMouseMove = (e: MouseEvent) => {
          const rx = (e.clientX / window.innerWidth  - 0.5) * 45;
          const ry = (e.clientY / window.innerHeight - 0.5) * 28;
          if (glowRef.current)
            gsap.to(glowRef.current,    { x: rx,        y: ry,        duration: 1.8, ease: 'power2.out' });
          if (dotGridRef.current)
            gsap.to(dotGridRef.current, { x: rx * 0.18, y: ry * 0.18, duration: 2.4, ease: 'power2.out' });
        };
        window.addEventListener('mousemove', onMouseMove);

        // GSAP hover zoom on "Crafting" and "Digital Legacies"
        const hoverCleanups: (() => void)[] = [];

        const attachZoom = (el: HTMLElement | null, scale: number, glow?: string) => {
          if (!el) return;
          const enter = () => gsap.to(el, { scale, filter: `drop-shadow(0 0 48px ${glow})`, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
          const leave = () => gsap.to(el, { scale: 1, filter: 'drop-shadow(0 0 0px rgba(111,166,31,0))', duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
          el.addEventListener('mouseenter', enter);
          el.addEventListener('mouseleave', leave);
          hoverCleanups.push(() => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); });
        };

        attachZoom(line1Ref.current, 1.08);
        attachZoom(line2Ref.current, 1.1);

        return () => {
          ctx.revert();
          window.removeEventListener('mousemove', onMouseMove);
          hoverCleanups.forEach(fn => fn());
        };
      }
    );
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Dot grid — slightly oversized so parallax doesn't expose edges */}
      <div
        ref={dotGridRef}
        className="absolute -inset-16 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(111,166,31,0.65) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Single centered glow — follows mouse */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-primary/10 rounded-full blur-[130px] pointer-events-none"
      />

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-5xl mx-auto">

          {/* Pre-title badge */}
          <div ref={taglineRef} className="mb-8 flex items-center justify-center gap-3 opacity-0">
            <div className="h-px w-8 bg-primary/50" />
            <span className="text-[10px] font-semibold tracking-[0.32em] text-primary/75 uppercase select-none">
              Creative &amp; Digital Agency
            </span>
            <div className="h-px w-8 bg-primary/50" />
          </div>

          <div className="mb-6 space-y-0">

            {/* Line 1 — "Crafting" */}
            <div className="overflow-hidden py-1 pb-3">
              <h1
                ref={line1Ref}
                className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-none cursor-default transition-transform duration-500 ease-out hover:scale-105 will-change-transform"
                style={{ letterSpacing: '0.28em' }}
              >
                Crafting
              </h1>
            </div>

            {/* Line 2 — "Digital Legacies" */}
            <div className="overflow-hidden py-2">
              <h1
                ref={line2Ref}
                className="text-4xl sm:text-6xl md:text-7xl font-black leading-none pb-3 cursor-default transition-transform duration-500 ease-out hover:scale-105 will-change-transform"
                style={{
                  letterSpacing: '-0.025em',
                  background: 'linear-gradient(135deg, hsl(94,67%,60%) 0%, hsl(94,67%,38%) 48%, hsl(94,67%,54%) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Digital Legacies
              </h1>
            </div>

            {/* Line 3 — "Not Just Campaigns" */}
            <div ref={line3Ref} className="opacity-0">
              <h1
                className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide text-white/35 leading-[1.2] cursor-default transition-transform duration-500 ease-out hover:scale-105 will-change-transform"
              >
                Not Just Campaigns
              </h1>
            </div>
          </div>

          {/* Subtitle — key phrases highlighted */}
          <p
            ref={subtitleRef}
            className="text-sm md:text-base text-foreground/45 max-w-md mx-auto mb-8 leading-relaxed font-light tracking-wide opacity-0"
          >
            We engineer growth through{' '}
            <span className="text-primary font-semibold">disruptive strategies</span>
            {' '}and{' '}
            <span className="text-primary font-semibold">compelling creative</span>
            {' '}that builds brands{' '}
            <span className="text-foreground/75 font-medium italic">built to last.</span>
          </p>

          {/* CTA */}
          <div ref={ctaRef} className="flex justify-center opacity-0">
            <Button
              asChild
              size="lg"
              className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all duration-300 hover:scale-105"
            >
              <Link href="#contact" className="flex items-center gap-2.5">
                Let's Build Your Legacy
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}

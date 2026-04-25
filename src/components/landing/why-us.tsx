'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const reasons = [
  {
    title: 'Data-Driven Decisions',
    description: 'We replace guesswork with granular data analysis to drive every strategic move.',
  },
  {
    title: 'Transparent Reporting',
    description: 'You get clear, concise reports that show you exactly what\'s working and why.',
  },
  {
    title: 'Dedicated Partnership',
    description: 'We act as an extension of your team, fully invested in your success.',
  },
  {
    title: 'Future-Forward Approach',
    description: 'We stay ahead of the curve, leveraging the latest tech and trends for your brand.',
  },
];

export function WhyUs() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !sectionRef.current || typeof window === 'undefined') return;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          if (leftRef.current) {
            gsap.fromTo(
              leftRef.current.children,
              { opacity: 0, y: 30 },
              {
                opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
                scrollTrigger: { trigger: leftRef.current, start: 'top 85%' },
              }
            );
          }
          if (rightRef.current) {
            gsap.fromTo(
              rightRef.current.children,
              { opacity: 0, x: 30 },
              {
                opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: rightRef.current, start: 'top 85%' },
              }
            );
          }
        }, sectionRef);
        return () => ctx.revert();
      }
    );
  }, [mounted]);

  return (
    <section ref={sectionRef} id="why-us" className="relative py-2 md:py-10">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-20 items-start max-w-6xl mx-auto">
          {/* Left */}
          <div ref={leftRef} className="space-y-6 lg:sticky lg:top-28">
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase block">
              The Adnora Advantage
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
              Why Partner{' '}
              <span
                className="pb-2 inline-block"
                style={{
                  background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                With Us?
              </span>
            </h2>
            <p className="text-foreground/55 leading-relaxed text-sm max-w-sm">
              In a sea of digital noise, you need a partner who cuts through. At Adnora, we combine creative firepower with strategic precision to build brands that stand the test of time.
            </p>
            <Button
              asChild
              className="group bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-5 text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300"
            >
              <Link href="#contact" className="flex items-center gap-2">
                Discuss Your Project
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Right — numbered list */}
          <div ref={rightRef} className="divide-y divide-white/8">
            {reasons.map((reason, index) => (
              <div key={reason.title} className="group flex items-start gap-6 py-7 first:pt-0 last:pb-0">
                <span className="text-[10px] font-mono tracking-[0.15em] text-primary/40 mt-0.5 flex-shrink-0 w-5">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold mb-1.5 group-hover:text-primary transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-foreground/55 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

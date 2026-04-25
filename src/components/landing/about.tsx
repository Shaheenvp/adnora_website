'use client';

import { useEffect, useRef, useState } from 'react';

const pillars = [
  {
    number: '01',
    title: 'Strategy First',
    description: 'We dive deep into your brand, audience, and goals to build a precise roadmap before a single word of copy is written.',
  },
  {
    number: '02',
    title: 'Creative Excellence',
    description: 'Our team of creators and marketers craft compelling narratives and visuals that captivate audiences and drive action.',
  },
  {
    number: '03',
    title: 'Growth-Driven',
    description: 'We are laser-focused on measurable results — from traffic and leads to sales and long-term brand loyalty.',
  },
];

export function About() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const splitRef   = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !sectionRef.current || typeof window === 'undefined') return;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          if (splitRef.current) {
            gsap.fromTo(
              splitRef.current.children,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: splitRef.current, start: 'top 85%' } }
            );
          }
          if (pillarsRef.current) {
            gsap.fromTo(
              pillarsRef.current.children,
              { opacity: 0, y: 36 },
              { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: pillarsRef.current, start: 'top 88%' } }
            );
          }
        }, sectionRef);
        return () => ctx.revert();
      }
    );
  }, [mounted]);

  return (
    <section ref={sectionRef} id="about" className="relative py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">

        {/* Split header: headline left, manifesto right */}
        <div ref={splitRef} className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20 items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-5 block">
              Who We Are
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
              Engineers of{' '}
              <span
                className="pb-2 inline-block"
                style={{
                  background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Digital Growth
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-foreground/60 text-base leading-relaxed border-l-2 border-primary/50 pl-6">
              We're not a vendor. We're a growth partner built for brands that refuse to be average —
              blending strategy, creativity, and data into campaigns that leave a lasting mark.
            </p>
          </div>
        </div>

        {/* Pillars — number-led, no icons */}
        <div
          ref={pillarsRef}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]"
        >
          {pillars.map(({ number, title, description }) => (
            <div
              key={title}
              className="group px-0 md:px-10 py-10 first:pl-0 last:pr-0 hover:bg-primary/[0.03] transition-colors duration-300"
            >
              <span className="text-6xl font-black text-primary/[0.12] block mb-5 leading-none select-none">
                {number}
              </span>
              <h3 className="text-base font-bold mb-2.5 group-hover:text-primary transition-colors duration-300">
                {title}
              </h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

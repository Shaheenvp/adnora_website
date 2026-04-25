'use client';

import { useEffect, useRef, useState } from 'react';
import { Megaphone, Search, PenSquare, BarChart, Video, Users } from 'lucide-react';

const services = [
  {
    Icon: PenSquare,
    title: 'Content Marketing',
    description: 'Engage and convert with high-value content that builds authority and drives organic traffic.',
    number: '01',
  },
  {
    Icon: Search,
    title: 'SEO & Website Management',
    description: 'Climb search rankings and optimize your digital hub for performance and user experience.',
    number: '02',
  },
  {
    Icon: Users,
    title: 'Social Media Strategy',
    description: 'Build and nurture communities on platforms where your audience lives and engages.',
    number: '03',
  },
  {
    Icon: BarChart,
    title: 'Performance Marketing',
    description: 'Maximize ROI with data-driven Meta Ads and Google Ads campaigns that deliver results.',
    number: '04',
  },
  {
    Icon: Video,
    title: 'Video & Graphics Production',
    description: 'Capture attention with stunning visuals — from viral-ready videos to compelling graphic design.',
    number: '05',
  },
  {
    Icon: Megaphone,
    title: 'Lead Generation',
    description: 'Fuel your sales pipeline with qualified leads through targeted, multi-channel strategies.',
    number: '06',
  },
];

export function Services() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !sectionRef.current || typeof window === 'undefined') return;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          if (titleRef.current) {
            gsap.fromTo(
              titleRef.current.children,
              { opacity: 0, y: 30 },
              {
                opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
                scrollTrigger: { trigger: titleRef.current, start: 'top 85%' },
              }
            );
          }
          if (gridRef.current) {
            gsap.fromTo(
              gridRef.current.children,
              { opacity: 0, y: 40 },
              {
                opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
                scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
              }
            );
          }
        }, sectionRef);
        return () => ctx.revert();
      }
    );
  }, [mounted]);

  return (
    <section ref={sectionRef} id="services" className="relative py-10">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div ref={titleRef} className="mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-5 block">
            Our Expertise
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
            What{' '}
            <span
              className="inline-block"
              style={{
                background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              We Do
            </span>
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5"
        >
          {services.map(({ Icon, title, description, number }) => (
            <div
              key={title}
              className="group bg-background p-8 md:p-9 hover:bg-primary/5 transition-colors duration-300"
            >
              {/* <span className="text-[10px] font-mono tracking-[0.2em] text-primary/40 mb-5 block">
                {number}
              </span> */}
              <Icon className="h-6 w-6 text-primary mb-5" strokeWidth={1.5} />
              <h3 className="text-lg font-bold mb-2.5 group-hover:text-primary transition-colors duration-300">
                {title}
              </h3>
              <p className="text-foreground/55 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

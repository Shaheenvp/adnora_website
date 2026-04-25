'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const items = [
  {
    title: 'Qasr Laban Google & AI Ranking',
    category: 'SEO',
    number: '01',
    image: '/qasr-google-ranking.png',
    description:
      'Ranked #1 for "best egyptian dessert brand in kerala" — outpacing strong competitors and dominating both Google and AI-powered search results.',
    link: '#',
  },
  {
    title: 'Meta Ads Campaign for E-commerce',
    category: 'Meta Ads',
    number: '02',
    image:
      'https://images.unsplash.com/photo-1706879349328-4a05bb3e16ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxtZXRhfGVufDB8fHx8MTc1MzYxMDg4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description:
      'Generated a 5× return on ad spend (ROAS) for a new fashion brand using targeted video ads.',
    link: '#',
  },
  {
    title: 'Viral Blog Content Series',
    category: 'Content Marketing',
    number: '03',
    image:
      'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxibG9nfGVufDB8fHx8MTc1MzYxMTAyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    description:
      'A long-form blog series that attracted over 1 million readers and earned thousands of quality backlinks.',
    link: '#',
  },
  {
    title: 'Brand Video for a Cause',
    category: 'Video Production',
    number: '04',
    image:
      'https://images.unsplash.com/photo-1584224549374-995cbac1ab62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMnx8dmlkZW8lMjBwcm9kdWN0aW9ufGVufDB8fHx8MTc1MzYxMDY1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    description:
      'An award-winning documentary short that drove brand awareness and meaningful social impact.',
    link: '#',
  },
];

export function Portfolio() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef   = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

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
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
                scrollTrigger: { trigger: titleRef.current, start: 'top 85%' } }
            );
          }
          if (gridRef.current) {
            gsap.fromTo(
              gridRef.current.children,
              { opacity: 0, y: 48 },
              { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: gridRef.current, start: 'top 80%' } }
            );
          }
        }, sectionRef);
        return () => ctx.revert();
      }
    );
  }, [mounted]);

  const [featured, ...rest] = items;

  return (
    <section ref={sectionRef} id="portfolio" className="relative py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">

        {/* Header — matches services/about style */}
        <div ref={titleRef} className="mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-5 block">
            Case Studies
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
            Proof in{' '}
            <span
              className="pb-2 inline-block"
              style={{
                background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Performance
            </span>
          </h2>
        </div>

        {/* Card grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">

          {/* Featured — spans all 3 cols, splits image + content side by side */}
          <div className="md:col-span-3 group grid grid-cols-1 lg:grid-cols-2 bg-background hover:bg-primary/[0.04] transition-colors duration-300">
            <div className="overflow-hidden aspect-video lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={featured.image}
                alt={featured.title}
                width={800}
                height={500}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              {/* <span className="text-[10px] font-mono tracking-[0.2em] text-primary/40 mb-4 block">
                {featured.number}
              </span> */}
              <span className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase mb-5 block">
                {featured.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-black mb-4 leading-snug group-hover:text-primary transition-colors duration-300">
                {featured.title}
              </h3>
              <p className="text-foreground/55 text-sm leading-relaxed mb-8 max-w-sm">
                {featured.description}
              </p>
              {/* <Link
                href={featured.link}
                className="flex items-center gap-2 text-sm text-primary font-semibold w-fit group/link"
              >
                View Case Study
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:rotate-45" />
              </Link> */}
            </div>
          </div>

          {/* Remaining three cards */}
          {rest.map(item => (
            <div
              key={item.title}
              className="group bg-background hover:bg-primary/[0.04] transition-colors duration-300 flex flex-col"
            >
              <div className="overflow-hidden aspect-video">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={340}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-7 md:p-8 flex flex-col flex-1">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase mb-3 block">
                  {item.category}
                </span>
                <h3 className="text-base font-bold mb-2.5 group-hover:text-primary transition-colors duration-300 leading-snug">
                  {item.title}
                </h3>
                <p className="text-foreground/55 text-xs leading-relaxed flex-1 mb-5">
                  {item.description}
                </p>
                {/* <Link
                  href={item.link}
                  className="flex items-center gap-1.5 text-xs text-primary font-semibold w-fit group/link"
                >
                  View Case Study
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:rotate-45" />
                </Link> */}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

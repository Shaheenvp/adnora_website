'use client';

import * as React from 'react';
import { useEffect } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import gsap from 'gsap';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Work' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 }
      );
    }
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-500',
        isScrolled
          ? 'bg-background/90 backdrop-blur-xl border-b border-white/8'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6 lg:px-8 max-w-7xl">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Adnora Home">
          <Logo className="h-16 " />
        </Link>
        <div className='flex gap-3 items-center justify-between'> 
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wide text-foreground/60 hover:text-foreground transition-colors duration-200 uppercase"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            variant="outline"
            className="border-white/15 text-foreground/80 hover:border-primary hover:text-primary hover:bg-transparent rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300"
          >
            <Link href="#contact">Let's Talk</Link>
          </Button>
        </div>

        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background/95 backdrop-blur-xl border-l border-white/8">
              <nav className="flex h-full flex-col items-start justify-center gap-6 px-4">
                <Link href="/" className="mb-6" onClick={() => setIsMenuOpen(false)}>
                  <Logo className="h-10 w-auto" />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors uppercase tracking-wide"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  asChild
                  variant="outline"
                  className="mt-6 border-white/15 hover:border-primary hover:text-primary hover:bg-transparent rounded-full text-xs font-semibold tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Link href="#contact">Let's Talk</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

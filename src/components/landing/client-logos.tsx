'use client';

import Image from 'next/image';

const clientLogos = [
  { name: 'Madreena Kitchen',      logo: '/madreena-kitchen.png', alt: 'Madreena Kitchen' },
  { name: 'Edufy',                 logo: '/edufy.png',            alt: 'Edufy' },
  { name: 'Qasr Laban',           logo: '/qasr_logo.png',        alt: 'Qasr Laban' },
  { name: 'Beat Box',              logo: '/beatbox_logo.png',     alt: 'Beat Box' },
  { name: 'Haji Makaan Restaurant',logo: '/hajimakaan_logo.png',  alt: 'Haji Makaan' },
  { name: 'Client',                logo: '/red2.png',             alt: 'Client' },
];

const track = [...clientLogos, ...clientLogos];

export function ClientLogos() {
  return (
    <section className="relative py-14 border-y border-white/[0.06] overflow-hidden">
      {/* Subtle green tint wash */}
      <div className="absolute inset-0 bg-primary/[0.03] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 mb-8">
        <p className="text-center text-[10px] font-semibold tracking-[0.28em] text-foreground/30 uppercase">
          Brands We've Grown
        </p>
      </div>

      {/* Scrolling track */}
      <div className="relative w-full overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          className="flex items-center gap-10 md:gap-14 animate-scroll-logos"
          style={{ width: 'fit-content' }}
        >
          {track.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex-shrink-0 flex items-center justify-center w-[160px] md:w-[200px] h-[70px] md:h-[90px]"
            >
              <Image
                src={client.logo}
                alt={client.alt}
                width={200}
                height={90}
                className="object-contain w-full h-full opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

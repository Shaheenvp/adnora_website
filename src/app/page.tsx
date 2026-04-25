import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { ClientLogos } from '@/components/landing/client-logos';
import { About } from '@/components/landing/about';
import { Services } from '@/components/landing/services';
import { Workflow } from '@/components/landing/workflow';
import { Portfolio } from '@/components/landing/portfolio';
import { WhyUs } from '@/components/landing/why-us';
import { Contact } from '@/components/landing/contact';
import { Footer } from '@/components/landing/footer';
import { Testimonials } from '@/components/landing/testimonials';
import { Blog } from '@/components/landing/blog';
import { TaglineGenerator } from '@/components/landing/tagline-generator';
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider';

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="flex min-h-[100dvh] flex-col bg-background overflow-x-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden">
          <Hero />
          <About />
          <Services />
          <Workflow />
          <Portfolio />
          <WhyUs />
          <Testimonials />
          <ClientLogos />
          <Blog />
          {/* <TaglineGenerator /> */}
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

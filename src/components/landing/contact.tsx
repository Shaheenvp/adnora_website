'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '../ui/label';
import { Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.name,
          from_email: form.email,
          subject:    form.subject,
          message:    form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="py-12 md:py-20 border-t border-white/8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-20">
          {/* Left */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-5 block">
                Get In Touch
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-4">
                Let's Build Your{' '}
                <span
                  className="pb-2 inline-block"
                  style={{
                    background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Legacy
                </span>
              </h2>
              <p className="text-foreground/50 text-sm leading-relaxed max-w-sm">
                Have a project in mind? We're here to listen and turn your vision into reality.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <a href="mailto:info@adnoraproductions.in" className="flex items-center gap-4 group">
                <div className="p-2.5 rounded-full border border-white/10 group-hover:border-primary/40 transition-colors duration-300">
                  <Mail className="h-4 w-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.15em] text-foreground/35 uppercase mb-0.5">Email</p>
                  <p className="text-sm text-foreground/70 group-hover:text-primary transition-colors duration-200">
                    info@adnoraproductions.in
                  </p>
                </div>
              </a>
              <a href="tel:+919544453993" className="flex items-center gap-4 group">
                <div className="p-2.5 rounded-full border border-white/10 group-hover:border-primary/40 transition-colors duration-300">
                  <Phone className="h-4 w-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.15em] text-foreground/35 uppercase mb-0.5">Phone</p>
                  <p className="text-sm text-foreground/70 group-hover:text-primary transition-colors duration-200">
                    +91 95444 53993
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs text-foreground/50 tracking-wide">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="bg-transparent border-white/10 focus:border-primary/50 rounded-none h-10 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs text-foreground/50 tracking-wide">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="bg-transparent border-white/10 focus:border-primary/50 rounded-none h-10 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-xs text-foreground/50 tracking-wide">Subject</Label>
                <Input
                  id="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="bg-transparent border-white/10 focus:border-primary/50 rounded-none h-10 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs text-foreground/50 tracking-wide">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="bg-transparent border-white/10 focus:border-primary/50 rounded-none text-sm resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none h-11 text-sm font-semibold tracking-wide shadow-lg shadow-primary/20 hover:shadow-primary/35 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {status === 'sending' ? 'Submitting...' : 'Submit'}
              </Button>

              {status === 'success' && (
                <p className="flex items-center justify-center gap-2 text-xs text-primary tracking-wide">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Message received — we'll be in touch soon.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center justify-center gap-2 text-xs text-red-400 tracking-wide">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Something went wrong. Please try again or contact us directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

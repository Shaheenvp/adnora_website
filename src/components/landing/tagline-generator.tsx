'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Sparkles, LoaderCircle, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { handleGenerateTaglines } from '@/app/actions';
import { GenerateTaglinesInput } from '@/ai/flows/generate-taglines';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  companyName: z.string().min(2, { message: 'Company name must be at least 2 characters.' }),
  companyDescription: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  keywords: z.string().min(3, { message: 'Please provide at least one keyword.' }),
  numTaglines: z.coerce.number().min(1).max(5),
});

const inputClass =
  'bg-transparent border-white/10 focus:border-primary/50 rounded-none h-10 text-sm text-foreground placeholder:text-foreground/30';

export function TaglineGenerator() {
  const [loading, setLoading]   = useState(false);
  const [taglines, setTaglines] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: '',
      companyDescription: '',
      keywords: '',
      numTaglines: 3,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setTaglines([]);
    const result = await handleGenerateTaglines(values as GenerateTaglinesInput);
    if (result.error) {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    } else if (result.data?.taglines) {
      setTaglines(result.data.taglines);
    }
    setLoading(false);
  }

  return (
    <section id="tagline-generator" className="relative py-24 border-t border-white/[0.06]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">

        {/* Header — matches other sections */}
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-5 flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" /> AI-Powered
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
            Generate Your{' '}
            <span
              className="pb-2 inline-block"
              style={{
                background: 'linear-gradient(135deg, hsl(94,67%,55%) 0%, hsl(94,67%,38%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Tagline
            </span>
          </h2>
          <p className="mt-4 text-foreground/45 text-sm leading-relaxed max-w-sm">
            Describe your brand and let our AI craft memorable taglines for you — instantly.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5">

          {/* Left — form */}
          <div className="bg-background p-8 md:p-10">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-foreground/35 uppercase mb-8">
              Tell Us About Your Brand
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-foreground/50 tracking-wide">Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Adnora Productions" className={inputClass} {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companyDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-foreground/50 tracking-wide">What does your company do?</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., A digital agency that helps brands grow through creative strategy and performance marketing."
                          rows={3}
                          className="bg-transparent border-white/10 focus:border-primary/50 rounded-none text-sm resize-none text-foreground placeholder:text-foreground/30"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-foreground/50 tracking-wide">Keywords</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., creative, bold, results-driven" className={inputClass} {...field} />
                      </FormControl>
                      <FormDescription className="text-[11px] text-foreground/30">
                        Comma-separated words that capture your brand's personality.
                      </FormDescription>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="numTaglines"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-foreground/50 tracking-wide">How many taglines? (1–5)</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="5" className={inputClass} {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none h-11 text-sm font-semibold tracking-wide shadow-lg shadow-primary/20 hover:shadow-primary/35 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading
                    ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Generating…</>
                    : <><Sparkles className="h-4 w-4" /> Generate Taglines</>
                  }
                </Button>
              </form>
            </Form>
          </div>

          {/* Right — results */}
          <div className="bg-background p-8 md:p-10 flex flex-col">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-foreground/35 uppercase mb-8">
              Your Generated Taglines
            </p>

            {loading && (
              <div className="flex flex-col items-center justify-center flex-1 gap-4 text-foreground/35">
                <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
                <p className="text-sm tracking-wide">Generating creative ideas…</p>
              </div>
            )}

            {!loading && taglines.length === 0 && (
              <div className="flex flex-col items-center justify-center flex-1 gap-4 text-foreground/20">
                <Lightbulb className="h-10 w-10 text-primary/40" />
                <p className="text-sm tracking-wide text-center max-w-xs">
                  Fill in the form and hit Generate — your taglines will appear here.
                </p>
              </div>
            )}

            {taglines.length > 0 && (
              <ul className="space-y-3">
                {taglines.map((tagline, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 border border-white/[0.08] p-5 hover:border-primary/30 hover:bg-primary/[0.03] transition-colors duration-300"
                  >
                    <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80 leading-relaxed">{tagline}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

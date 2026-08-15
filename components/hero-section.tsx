import Image from "next/image";
import { ArrowRight, TrendingUp } from "lucide-react";

export function HeroSection() {
  const metrics = [
    { value: "124M+", label: "Organic Impressions" },
    { value: "10,000+", label: "Articles & Assets" },
    { value: "35%+", label: "Growth (6 Mo)" },
    { value: "1M+", label: "Annual Clicks" },
  ];

  return (
    <section id="top" className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden bg-background py-8 lg:py-10">
      {/* Background Subtle Glow Highlights (Contained inside overflow-hidden) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-20 size-[450px] rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-1/2 -right-20 size-[400px] rounded-full bg-amber-500/5 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Bio & Action Buttons (7 Cols) */}
          <div className="md:col-span-7 flex flex-col justify-center">
            {/* Availability Pill */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-semibold text-emerald-900 tracking-wide uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-600"></span>
                </span>
                Available for new projects & strategy
              </span>
            </div>

            {/* Compact Editorial Headline */}
            <h1 className="mt-4 font-display text-3xl leading-[1.12] font-semibold text-foreground sm:text-4xl lg:text-5xl tracking-tight">
              Hello, I am <span className="font-bold text-primary">Rimjhim</span>, a professional{" "}
              <span className="font-bold text-gradient-ink">SEO Content Strategist</span> & Storyteller
            </h1>

            {/* Subtitle / Narrative */}
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              An English Literature Graduate combining creative narratives with search engine optimization. 
              I craft data-driven SEO strategies, long-form articles, and content ecosystems that turn complex topics into organic growth.
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                Let&apos;s Get Started <ArrowRight className="size-3.5" />
              </a>
              <a
                href="#case-study"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-2.5 text-xs sm:text-sm font-semibold text-foreground shadow-2xs transition-all hover:bg-secondary hover:border-primary/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                View Case Study
              </a>
            </div>

            {/* Compact Stats Bar */}
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border/70 pt-5">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col">
                  <dt className="font-display text-xl sm:text-2xl font-bold text-primary tracking-tight">
                    {m.value}
                  </dt>
                  <dd className="mt-0.5 text-[11px] font-medium text-muted-foreground leading-tight">
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Compact Portrait Card (5 Cols) */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
              {/* Soft Ambient Backdrop */}
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-tr from-primary/20 via-primary/5 to-amber-500/10 blur-lg opacity-70" />

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-[1.8rem] border border-border/80 bg-card shadow-lg">
                <Image
                  src="/rimjhim.png"
                  alt="Rimjhim Kalita — SEO Content Strategist"
                  width={600}
                  height={750}
                  priority
                  className="w-full object-cover object-top aspect-[4/4.8]"
                />

                {/* Floating Metric Badge - High Contrast Light Glass Card */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-border/80 bg-card/95 p-3 backdrop-blur-md shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                      <TrendingUp className="size-4 text-amber-300" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-foreground leading-tight truncate">
                        124M+ Organic Impressions
                      </p>
                      <p className="text-[11px] font-medium text-muted-foreground truncate">
                        SPM IAS Academy AI Overview
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

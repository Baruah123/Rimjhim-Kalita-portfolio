import { TrendingUp, CheckCircle2, Search, ArrowUpRight, Sparkles } from "lucide-react";

export function CaseStudySection() {
  const highlights = [
    {
      title: "124+ Million Organic Impressions",
      description: "Data-driven SEO strategies that generated over 124 million organic impressions on Google Search & AI Overviews.",
      stat: "124M+",
    },
    {
      title: "10,000+ Content Pieces Built",
      description: "Authored, edited, or strategically managed over 10,000 content assets across educational domains.",
      stat: "10,000+",
    },
    {
      title: "1M+ Annual Organic Clicks",
      description: "Consistently drove over 1 million organic search clicks annually across flagship educational platforms.",
      stat: "1M+/yr",
    },
    {
      title: "35% Growth in 6 Months",
      description: "Accelerated organic website traffic by 35% within 6 months through search intent mapping and topic clustering.",
      stat: "+35%",
    },
  ];

  return (
    <section id="case-study" className="border-y border-border/80 bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Featured Case Study & Results
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              SPM IAS Academy — Scaling Organic Visibility to 124M+ Impressions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-foreground/80">
              A comprehensive SEO content strategy for East India&apos;s premier coaching academy for UPSC & APSC examinations.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-2xl border border-primary/20 bg-card px-4 py-2.5 shadow-xs">
            <Sparkles className="size-4 text-amber-500" />
            <span className="text-xs font-bold text-foreground uppercase tracking-wider">
              Google Rank #1 & AI Overview Featured
            </span>
          </div>
        </div>

        {/* 4 Impact Stat Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-primary">
                {h.stat}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                {h.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {h.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main Case Study Card Container */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10 shadow-lg">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 items-center">
            {/* Left Strategy Breakdown (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-secondary/80 px-3 py-1 text-[11px] font-semibold text-primary">
                  Lead SEO Content Strategist (Oct 2022 – Present)
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                  The Content Engine Behind 124 Million Search Impressions
                </h3>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-foreground/85">
                As the lead SEO content strategist, I built a scalable content ecosystem targeting competitive examination keywords across UPSC, APSC, SSC, Banking, NEET, and JEE.
              </p>

              <ul className="space-y-2.5 border-t border-border/80 pt-4">
                {[
                  "Built topic clusters around high-intent prelims and mains exam queries.",
                  "Structured content to rank directly on Google AI Overviews and snippet blocks.",
                  "Scripted high-converting YouTube educational content that multiplied subscriber reach.",
                  "Conducted continuous content audits, internal linking passes, and GSC optimization.",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Proof Card Graphic Mockup (5 Cols - Fully Contained) */}
            <div className="lg:col-span-5 w-full">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl">
                {/* Header Bar */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <Search className="size-3.5 text-emerald-400" />
                    <span className="text-[11px] font-mono text-slate-300">Google Search & AI Overview</span>
                  </div>
                  <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                    RANK #1
                  </span>
                </div>

                {/* Simulated AI Overview Snippet */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                    <Sparkles className="size-3.5" /> Google AI Overview — SPM IAS Academy
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    &ldquo;SPM IAS Academy in Guwahati is widely recognized as a premier coaching institute for APSC & UPSC preparation, providing structured study materials, current affairs digests, and daily answer writing guidance...&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                    <span>124M+ Impressions</span>
                    <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                      1M+ Annual Clicks <ArrowUpRight className="size-3" />
                    </span>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-center">
                  <div className="rounded-xl bg-slate-900/90 p-2.5 border border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Growth Velocity</p>
                    <p className="text-sm font-bold text-emerald-400 mt-0.5">+35% in 6 Months</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 p-2.5 border border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Total Assets</p>
                    <p className="text-sm font-bold text-amber-400 mt-0.5">10,000+ Pieces</p>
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

import { BookOpen, Sparkles, Target, Award, Quote } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="border-y border-border/80 bg-secondary/30 py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Main 2-Column Section Grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          
          {/* Left Column: Heading & Quote (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                About Me & Vision
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold leading-snug text-foreground">
                Blending Literary Storytelling with Technical SEO
              </h2>
            </div>

            {/* Clean Quote Box */}
            <div className="rounded-2xl border border-primary/20 bg-card p-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
                  <Quote className="size-4.5" />
                </div>
                <div>
                  <p className="font-display text-base font-medium text-foreground italic leading-relaxed">
                    &ldquo;Great SEO brings users to a page. Great storytelling keeps them there.&rdquo;
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-primary">
                    — Rimjhim Kalita
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & English Lit Edge (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-foreground/85">
              <p>
                I&apos;m an <strong className="text-primary font-bold">SEO Content Strategist, Content Writer, and Storyteller</strong> with an academic foundation in English Literature. Over the years, I have written, edited, and optimized <strong className="text-foreground font-bold">10,000+ pieces of content</strong> across educational and corporate domains.
              </p>

              <p>
                My content has collectively generated over <strong className="text-primary font-bold">124+ million organic impressions</strong> on Google Search and featured prominently on Google AI Overviews for <strong className="text-foreground font-bold">SPM IAS Academy</strong>.
              </p>
            </div>

            {/* Integrated English Literature Advantage Box */}
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
              <div className="flex items-center gap-2 text-primary mb-3">
                <BookOpen className="size-4 text-amber-600 shrink-0" />
                <h3 className="font-display text-sm sm:text-base font-bold text-foreground">
                  The English Literature Advantage in SEO
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border/60 bg-secondary/30 p-3">
                  <p className="font-semibold text-foreground text-xs flex items-center gap-1.5">
                    <Target className="size-3.5 text-primary" /> Empathy
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-tight">
                    Understanding user intent beyond simple keywords.
                  </p>
                </div>

                <div className="rounded-xl border border-border/60 bg-secondary/30 p-3">
                  <p className="font-semibold text-foreground text-xs flex items-center gap-1.5">
                    <Sparkles className="size-3.5 text-primary" /> Clarity
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-tight">
                    Structuring complex topics for Google AI Overviews.
                  </p>
                </div>

                <div className="rounded-xl border border-border/60 bg-secondary/30 p-3">
                  <p className="font-semibold text-foreground text-xs flex items-center gap-1.5">
                    <Award className="size-3.5 text-primary" /> EEAT Authority
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-tight">
                    Building authentic trust through research.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import { Search, Compass, PenTool, CheckCircle } from "lucide-react";

export function ServicesSection() {
  const serviceCategories = [
    {
      icon: Search,
      title: "SEO Strategy",
      description: "Data-driven research and topical architecture built for search engine visibility and top-of-funnel dominance.",
      skills: [
        "Keyword Research",
        "Search Intent Mapping",
        "Topic Clustering",
        "Content Gap Analysis",
        "Competitor Research",
        "Internal Linking Strategy",
        "On-Page SEO",
        "Semantic SEO",
        "EEAT Optimization",
      ],
    },
    {
      icon: Compass,
      title: "Content Strategy",
      description: "End-to-end editorial planning that converts passive readers into loyal followers and qualified leads.",
      skills: [
        "Content Calendars",
        "Pillar Pages",
        "Blog Strategy",
        "Website Content",
        "Landing Pages",
        "Educational Content",
        "Local SEO Content",
        "Content Audits",
        "Brand Messaging",
      ],
    },
    {
      icon: PenTool,
      title: "Writing Expertise",
      description: "High-impact editorial writing tailored across diverse formats, from long-form analysis to YouTube scripts.",
      skills: [
        "SEO Blogs",
        "Long-form Articles",
        "Educational Content",
        "Website Copy",
        "Service Pages",
        "YouTube Scripts",
        "Case Studies",
        "Press Releases",
        "Thought Leadership",
        "AI-Assisted Workflows",
      ],
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            What I Do
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground">
            Content That Ranks, Resonates & Converts
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground">
            I combine analytical SEO rigor with creative storytelling across every stage of the content lifecycle.
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="mt-10 sm:mt-14 grid gap-6 md:grid-cols-3">
          {serviceCategories.map((service) => (
            <div
              key={service.title}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-5 sm:p-7 md:p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div>
                <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="size-5.5 text-amber-600 group-hover:text-amber-300" />
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                <div className="mt-5 border-t border-border/80 pt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                    Core Competencies
                  </h4>
                  <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                    {service.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1 sm:gap-1.5 rounded-lg border border-border/60 bg-secondary/50 px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium text-foreground transition-colors group-hover:border-primary/20"
                      >
                        <CheckCircle className="size-3 text-emerald-600 shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

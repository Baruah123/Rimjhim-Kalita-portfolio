import { MapPin } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      company: "SPM IAS Academy",
      role: "SEO Content Strategist & SEO Content Writer",
      period: "October 2022 – Present",
      location: "Guwahati, Assam",
      summary:
        "Lead SEO content strategist driving data-driven content architectures, topical authority building, and high-converting organic growth across competitive examination verticals.",
      achievements: [
        "Produced & optimized 10,000+ content assets including blogs, landing pages, service pages, pillar content, and FAQs.",
        "Contributed to 124+ million organic impressions through strategic SEO planning and search intent mapping.",
        "Helped generate 1+ million organic clicks annually across flagship educational platforms.",
        "Increased organic traffic by 35% within 6 months through keyword research, topic clustering, and on-page SEO.",
        "Targeted competitive keywords across UPSC, APSC, SSC, Banking, NEET, JEE, Healthcare, and Real Estate domains.",
        "Scripted educational YouTube content and promotional campaigns that multiplied audience reach and subscriber retention.",
      ],
    },
    {
      company: "Competition Care",
      role: "Content Writer",
      period: "2023",
      location: "Assam, India",
      summary:
        "Worked with academic faculty to author high-quality study resources and model answer series for competitive examination aspirants.",
      achievements: [
        "Authored academic articles, model answers, test-series content, and study guides for APSC aspirants.",
        "Collaborated with faculty members to design structured learning resources for Prelims and Mains examinations.",
        "Simplified complex academic concepts into engaging, student-friendly content.",
        "Contributed to a 20% increase in student retention through effective educational content structure.",
      ],
    },
    {
      company: "eKuhipath",
      role: "Freelance Content Creator & YouTube Host",
      period: "2024",
      location: "Assam, India",
      summary:
        "Created daily current affairs digests and hosted video lecture series for UPSC & APSC aspirants.",
      achievements: [
        "Authored daily, weekly, and monthly current affairs digests for UPSC and APSC aspirants.",
        "Hosted the educational YouTube series 'Current Affairs Simplified by Rimjhim Kalita'.",
        "Participated in career guidance seminars and educational outreach programs.",
        "Verified facts and maintained high editorial standards across all published media.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Career Journey
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
            Work Experience & Impact
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground">
            A history of driving organic growth, authoring educational content, and building engaged audiences.
          </p>
        </div>

        {/* Timeline Container with Dedicated Center-Aligned Line */}
        <div className="mt-12 relative">
          {/* Vertical Timeline Axis Line (Starts at top-2 to perfectly match 1st dot) */}
          <div className="absolute left-3.5 sm:left-4 top-2.5 bottom-2.5 w-0.5 bg-primary/25 -translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp) => (
              <div key={exp.company} className="relative group pl-9 sm:pl-12">
                {/* 100% Perfectly Centered Circle Dot (Covers top of line) */}
                <div className="absolute left-3.5 sm:left-4 top-2.5 size-4.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow-xs transition-transform group-hover:scale-125" />

                {/* Company & Period Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-primary uppercase tracking-wider">
                      {exp.company}
                    </span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="size-3" /> {exp.location}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground bg-secondary px-3 py-1 rounded-full border border-border">
                    {exp.period}
                  </span>
                </div>

                {/* Job Title */}
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-foreground">
                  {exp.role}
                </h3>

                {/* Role Summary */}
                <p className="mt-3 text-sm text-foreground/85 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Clean Bullet Points */}
                <ul className="mt-4 space-y-2.5 border-t border-border/60 pt-4">
                  {exp.achievements.map((ach, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80 leading-relaxed">
                      <span className="size-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Wrench, Layers, CheckCircle2 } from "lucide-react";

export function ToolsIndustrySection() {
  const tools = [
    { name: "Google Search Console", category: "SEO & Analytics" },
    { name: "Google Analytics", category: "SEO & Analytics" },
    { name: "Ahrefs", category: "SEO & Analytics" },
    { name: "SEMrush", category: "SEO & Analytics" },
    { name: "Google Keyword Planner", category: "SEO & Analytics" },
    { name: "Screaming Frog", category: "Technical Audit" },
    { name: "WordPress", category: "CMS & Publishing" },
    { name: "Yoast SEO", category: "On-Page Plugin" },
    { name: "Rank Math", category: "On-Page Plugin" },
    { name: "ChatGPT & AI Workflows", category: "AI Content Operations" },
    { name: "Canva", category: "Visual Design" },
    { name: "Google Workspace", category: "Productivity" },
    { name: "Microsoft Office", category: "Productivity" },
  ];

  const industries = [
    { name: "Education & EdTech", sub: "UPSC, APSC, SSC, Banking, NEET, JEE" },
    { name: "Healthcare & Wellness", sub: "Medical awareness & patient guides" },
    { name: "Real Estate & Property", sub: "Buyer guides & local market analysis" },
    { name: "Digital Marketing", sub: "Growth strategies & agency content" },
    { name: "Travel & Hospitality", sub: "Destination guides & regional tourism" },
    { name: "Local Businesses", sub: "Geotargeted local SEO & service pages" },
  ];

  return (
    <section id="tools" className="border-y border-border/80 bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-2">
          {/* Left Side: Tools & Stack */}
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
              <Wrench className="size-4 text-amber-600" /> Tools & Platforms
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
              Industry-Standard SEO & Content Tech Stack
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Mastery over analytics tools, content management systems, crawling software, and AI-assisted workflows.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl border border-border bg-card p-3.5 transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <p className="text-xs font-bold text-foreground">{tool.name}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">{tool.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Multi-Industry Expertise */}
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
              <Layers className="size-4 text-amber-600" /> Domain Experience
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
              Multi-Industry Content Expertise
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Adaptable research and writing capability across competitive, technical, and consumer domains.
            </p>

            <div className="mt-8 space-y-4">
              {industries.map((ind) => (
                <div
                  key={ind.name}
                  className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/40"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-foreground">{ind.name}</p>
                      <p className="text-xs text-muted-foreground">{ind.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

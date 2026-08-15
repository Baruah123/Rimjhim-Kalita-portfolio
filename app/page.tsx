import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { CaseStudySection } from "@/components/case-study-section";
import { ExperienceSection } from "@/components/experience-section";
import { ToolsIndustrySection } from "@/components/tools-industry-section";
import { ContactSection } from "@/components/contact-section";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Sticky Header Navigation */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* About & Literature Philosophy */}
        <AboutSection />

        {/* Services & Core Skills */}
        <ServicesSection />

        {/* SPM IAS Academy Case Study & Impressions Metric */}
        <CaseStudySection />

        {/* Experience Timeline */}
        <ExperienceSection />

        {/* Tools & Industry Expertise */}
        <ToolsIndustrySection />

        {/* Contact Form & Direct Details */}
        <ContactSection />
      </main>

      {/* Floating Circular Back-to-Top Button */}
      <ScrollToTop />

      {/* Clean Structured Footer */}
      <footer className="border-t border-border bg-secondary/40 pt-10 pb-20 sm:pb-10">
        <div className="mx-auto max-w-6xl px-6 flex flex-col items-center text-center">
          {/* Brand Logo */}
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-tight text-primary flex items-center gap-0.5 mb-6"
          >
            Rimjhim<span className="text-amber-600">.</span>
          </a>

          {/* Structured Contact Links Stack */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-xs font-medium text-foreground/80 w-full max-w-2xl">
            <a
              href="mailto:rimjhimkalita38@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 transition-colors hover:border-primary/40 hover:text-primary shadow-2xs"
            >
              <Mail className="size-3.5 text-primary" />
              <span>rimjhimkalita38@gmail.com</span>
            </a>

            <a
              href="tel:+918473823094"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 transition-colors hover:border-primary/40 hover:text-primary shadow-2xs"
            >
              <Phone className="size-3.5 text-primary" />
              <span>+91 8473823094</span>
            </a>

            <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-muted-foreground shadow-2xs">
              <MapPin className="size-3.5 text-primary" />
              <span>Guwahati, Assam</span>
            </span>
          </div>

          {/* Divider Line */}
          <div className="w-full max-w-2xl border-t border-border/80 my-6" />

          {/* Bottom Copyright & Attribution */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Rimjhim Kalita. All rights reserved.</p>
            <span className="hidden sm:inline">•</span>
            <p className="flex items-center gap-1 font-medium">
              <span>Made by</span>
              <a
                href="https://www.avoybaruah.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
              >
                Avoy Baruah <ExternalLink className="size-3" />
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

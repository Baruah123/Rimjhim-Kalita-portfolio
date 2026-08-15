import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { CaseStudySection } from "@/components/case-study-section";
import { ExperienceSection } from "@/components/experience-section";
import { ToolsIndustrySection } from "@/components/tools-industry-section";
import { ContactSection } from "@/components/contact-section";
import { ScrollToTop } from "@/components/scroll-to-top";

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

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2">
            <p>© {new Date().getFullYear()} Rimjhim Kalita. All rights reserved.</p>
            <span className="hidden sm:inline">•</span>
            <p>
              Made by{" "}
              <a
                href="https://www.avoybaruah.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Avoy Baruah
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:rimjhimkalita38@gmail.com" className="hover:text-primary transition-colors">
              rimjhimkalita38@gmail.com
            </a>
            <a href="tel:+918473823094" className="hover:text-primary transition-colors">
              +91 8473823094
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

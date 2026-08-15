"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Mail, Phone, MapPin } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Case Study", href: "#case-study" },
    { label: "Experience", href: "#experience" },
    { label: "Tools", href: "#tools" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md transition-all">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand Logo */}
        <a href="#top" className="group flex items-center gap-1 font-display text-2xl font-bold tracking-tight text-primary">
          <span>Rimjhim</span>
          <span className="text-amber-600 transition-transform group-hover:scale-125">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Contact CTA & Details */}
        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-3 text-xs text-muted-foreground border-r border-border pr-4">
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5 text-primary" /> Guwahati, Assam
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-muted-foreground hover:bg-secondary md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        {/* Hanging Rope Google Widget (Hides when mobile hamburger menu is open) */}
        <div
          className={`group absolute top-[62px] right-4 sm:right-6 md:right-16 lg:right-24 flex flex-col items-center z-50 pointer-events-auto transition-all duration-300 ${
            mobileMenuOpen
              ? "opacity-0 pointer-events-none -translate-y-2"
              : scrolled
                ? "opacity-0 pointer-events-none -translate-y-2 md:opacity-100 md:pointer-events-auto md:translate-y-0"
                : "opacity-100 translate-y-0"
          }`}
        >
          {/* Rope Top Pin Anchor Node */}
          <div className="size-2.5 rounded-full bg-primary ring-2 ring-primary/20 shadow-xs -mb-0.5 z-10" />

          {/* Swinging Pendulum Assembly */}
          <div className="flex flex-col items-center origin-top animate-pendulum transition-transform duration-300 group-hover:scale-110 cursor-pointer">
            {/* Sleek Hanging Rope Line */}
            <div className="h-8 sm:h-10 w-0.5 bg-gradient-to-b from-primary via-amber-600 to-amber-500" />

            {/* Direct Google PNG Image Only */}
            <Image
              src="/google.png"
              alt="Google is my thing"
              width={48}
              height={48}
              priority
              className="drop-shadow-lg object-contain -mt-0.5 size-11 sm:size-13"
            />

            {/* Hover/Tap Tooltip */}
            <div className="absolute top-full mt-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
              <div className="rounded-xl border border-primary/30 bg-slate-900 px-3 py-1.5 text-xs font-bold text-white shadow-2xl flex items-center gap-1.5">
                <span>Google is my thing</span>
                <span className="text-amber-400">🚀</span>
              </div>
              <div className="mx-auto size-2 -mt-1 rotate-45 bg-slate-900 border-t border-l border-primary/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-background px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-foreground hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
              <a
                href="mailto:rimjhimkalita38@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Mail className="size-4 text-primary" /> rimjhimkalita38@gmail.com
              </a>
              <a
                href="tel:+918473823094"
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Phone className="size-4 text-primary" /> +91 8473823094
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 w-full text-center rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow"
              >
                Let&apos;s Talk
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export function ContactSection() {
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setSubmitted(true);
    }, 800);
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="surface-blade rounded-3xl p-8 md:p-16 text-primary-foreground shadow-2xl relative overflow-hidden">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] items-center">
            {/* Left Column: Direct Info & Storyteller Note */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Get In Touch
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl text-white">
                Let&apos;s Build Content That Drives Real Results
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
                Whether you need a full SEO content audit, high-ranking article series, or strategic content consulting, let&apos;s talk.
              </p>

              {/* Direct Contact Details */}
              <div className="mt-8 space-y-4 border-t border-white/20 pt-6">
                <a
                  href="mailto:rimjhimkalita38@gmail.com"
                  className="flex items-center gap-3 text-sm text-white hover:text-amber-300 transition-colors"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 shrink-0">
                    <Mail className="size-5 text-amber-300" />
                  </div>
                  <span>rimjhimkalita38@gmail.com</span>
                </a>

                <a
                  href="tel:+918473823094"
                  className="flex items-center gap-3 text-sm text-white hover:text-amber-300 transition-colors"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 shrink-0">
                    <Phone className="size-5 text-amber-300" />
                  </div>
                  <span>+91 8473823094</span>
                </a>

                <div className="flex items-center gap-3 text-sm text-primary-foreground/80">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 shrink-0">
                    <MapPin className="size-5 text-amber-300" />
                  </div>
                  <span>Guwahati, Assam, India</span>
                </div>
              </div>

              {/* Personal Touch Note */}
              <div className="mt-8 rounded-2xl bg-white/10 p-5 backdrop-blur-sm border border-white/15">
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                  Beyond Content
                </p>
                <p className="text-xs leading-relaxed text-white/90">
                  &ldquo;I see content as more than a marketing tool—it&apos;s the bridge between information and human connection.&rdquo;
                </p>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="rounded-2xl border border-white/20 bg-card p-6 md:p-8 text-foreground shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle className="size-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    Thank you for reaching out. I will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-xl border border-border bg-secondary px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary/80"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    Send a Direct Enquiry
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-foreground mb-1">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-foreground mb-1">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="john@company.com"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project" className="block text-xs font-semibold text-foreground mb-1">
                      Project Type / Subject
                    </label>
                    <input
                      id="project"
                      type="text"
                      placeholder="SEO Strategy, Long-form Articles, Content Audit..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-foreground mb-1">
                      Project Details & Timeline
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Tell me about your goals, target audience, and timeline..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={pending}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg disabled:opacity-50"
                  >
                    {pending ? "Sending..." : "Send Message"} <Send className="size-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const focusAreas = [
  "Business platforms and ERP workflows",
  "Scalable backend architecture",
  "Modern product UI and design systems",
];

const quickFacts = [
  { label: "Core Focus", value: "SaaS + ERP" },
  { label: "Region", value: "Kampala, UG" },
  { label: "Stack", value: "Next.js + TS" },
];

export default function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pb-24 pt-10 md:pb-32 md:pt-16">
      <div className="ambient-grid pointer-events-none absolute inset-0 -z-10 opacity-30" />

      <div className="section-shell">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-in fade-in-0 slide-in-from-bottom-5 space-y-7 duration-700">
            <Badge className="rounded-full bg-primary/15 px-4 py-1 text-primary" variant="secondary">
              Software Engineer
            </Badge>

            <h1 className="heading-balance text-4xl font-semibold leading-tight md:text-6xl">
              Building reliable software products that teams actually enjoy using.
            </h1>

            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
              I am Victoria Muwanguzi, and I design and build performant business systems
              across web and mobile. I care about clean architecture, practical UX, and
              shipping products that solve real operational problems.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" asChild className="rounded-full px-7">
                <Link href="#projects">
                  View Projects
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>

              <Button variant="outline" size="lg" asChild className="rounded-full px-7">
                <Link href="#contact">Start a Conversation</Link>
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="surface-glass rounded-2xl px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="surface-glass animate-in fade-in-0 slide-in-from-right-8 rounded-3xl p-6 duration-700 delay-150 md:p-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground">
              <Sparkles className="size-3.5" />
              2026 Focus
            </p>

            <div className="mt-5 space-y-4">
              {focusAreas.map((item) => (
                <div key={item} className="rounded-2xl border border-border/70 bg-background/35 px-4 py-3">
                  <p className="text-sm leading-relaxed text-foreground/90">{item}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              I combine engineering depth with product thinking to deliver software that is
              maintainable, measurable, and ready for growth.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

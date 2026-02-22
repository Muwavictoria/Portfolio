import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const skillGroups = [
  {
    title: "Core Engineering",
    items: ["Next.js", "React", "TypeScript", "Node.js"],
  },
  {
    title: "Data & Backend",
    items: ["Prisma", "MySQL", "REST APIs", "Architecture"],
  },
  {
    title: "Product & Delivery",
    items: ["Tailwind CSS", "shadcn/ui", "Git & GitHub", "Performance"],
  },
];

const focusPoints = [
  "Building accounting and ERP systems with clear operational workflows.",
  "Designing maintainable backend layers with practical scalability.",
  "Delivering clean interfaces that keep complexity manageable for users.",
  "Prioritizing performance, data accuracy, and long-term maintainability.",
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,oklch(0.85_0.08_176/.28),transparent_46%),radial-gradient(circle_at_85%_80%,oklch(0.82_0.11_86/.2),transparent_42%)]" />

      <div className="section-shell">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="space-y-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Capability
            </p>
            <h2 className="heading-balance text-3xl font-semibold md:text-5xl">
              Skills and Technologies
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              The tools and engineering patterns I use to build reliable software products.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <Card className="surface-glass rounded-3xl border-0 transition duration-300 hover:-translate-y-1">
              <CardContent className="space-y-6 p-7">
                <h3 className="text-xl font-semibold">Technical Stack</h3>

                {skillGroups.map((group) => (
                  <div key={group.title} className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {group.title}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="rounded-full border border-border/60 bg-secondary/70 px-3 py-1 text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="surface-glass rounded-3xl border-0 transition duration-300 hover:-translate-y-1">
              <CardContent className="space-y-5 p-7">
                <h3 className="text-xl font-semibold">What I Focus On</h3>
                <ul className="space-y-3.5">
                  {focusPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 rounded-full border border-primary/50 bg-primary/10 p-1 text-primary">
                        <Check className="size-3.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    title: "Accounting ERP System",
    description:
      "A full accounting and project operations platform built with Next.js, Prisma, and MySQL.",
    impact: "Automated reporting and reduced manual month-end tasks.",
    stack: ["Next.js", "Prisma", "MySQL"],
    github: "#",
    demo: "#",
    tone: "from-teal-500/35 via-cyan-500/15 to-emerald-300/30",
  },
  {
    title: "Inventory Management System",
    description:
      "Real-time stock visibility with role-based access controls and transaction tracking.",
    impact: "Improved replenishment decisions and lowered stock-outs.",
    stack: ["TypeScript", "Node.js", "REST APIs"],
    github: "#",
    demo: "#",
    tone: "from-orange-400/40 via-amber-300/15 to-yellow-200/30",
  },
  {
    title: "Portfolio v3",
    description:
      "A modern personal portfolio focused on strong storytelling, clean UI, and performance.",
    impact: "Clearer personal brand and higher quality project presentation.",
    stack: ["Next.js", "Tailwind", "shadcn/ui"],
    github: "#",
    demo: "#",
    tone: "from-sky-500/35 via-indigo-400/15 to-cyan-300/28",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="space-y-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Selected Work
            </p>
            <h2 className="heading-balance text-3xl font-semibold md:text-5xl">
              Featured Projects
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              A snapshot of the systems and applications I have built for real-world business
              operations.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="surface-glass group overflow-hidden rounded-3xl border-0 py-0 transition duration-300 hover:-translate-y-1"
              >
                <div className={`relative h-44 border-b border-border/70 bg-gradient-to-br ${project.tone}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.35),transparent_55%)]" />
                  <div className="relative flex h-full flex-col justify-end p-5">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-foreground/70">
                      Project Impact
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground/90">{project.impact}</p>
                  </div>
                </div>

                <CardHeader className="space-y-3 pb-1">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Badge key={item} variant="outline" className="rounded-full px-3 py-1 text-[0.7rem] uppercase tracking-[0.1em]">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3 pb-6">
                  <Button size="sm" className="flex-1 rounded-full" asChild>
                    <Link href={project.demo}>
                      Live Demo
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>

                  <Button size="sm" variant="outline" className="flex-1 rounded-full" asChild>
                    <Link href={project.github}>
                      GitHub
                      <Github className="size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

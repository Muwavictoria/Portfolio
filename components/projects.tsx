import Image from "next/image"
import Link from "next/link"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Accounting ERP System",
    description:
      "A full accounting and project management system built with Next.js, Prisma, and MySQL.",
    image: "/projects/erp.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Inventory Management System",
    description:
      "Real-time stock tracking system with role-based authentication.",
    image: "/projects/inventory.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio v3",
    description:
      "Modern developer portfolio built using shadcn and Tailwind.",
    image: "/projects/portfolio.png",
    github: "#",
    demo: "#",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Title */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured Projects
          </h2>
          <p className="text-muted-foreground">
            Some of the systems and applications I’ve built.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
              </CardContent>

              <CardFooter className="flex gap-3">
                <Button size="sm" asChild>
                  <Link href={project.demo}>Live Demo</Link>
                </Button>

                <Button size="sm" variant="outline" asChild>
                  <Link href={project.github}>GitHub</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

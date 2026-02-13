import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Prisma",
  "MySQL",
  "Node.js",
  "Tailwind CSS",
  "Shadcn UI",
  "REST APIs",
  "Git & GitHub",
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-muted/40">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Title */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground">
            Technologies I use to build scalable systems.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">What I Focus On</h3>
              <p className="text-muted-foreground text-sm">
                • Building accounting & ERP systems  
                • Designing scalable backend architectures  
                • Clean UI/UX with modern components  
                • Performance & database optimization  
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

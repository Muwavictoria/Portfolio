"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-muted/40" />

      <div className="max-w-4xl text-center space-y-6">
        
        {/* Small Intro */}
        <p className="text-sm uppercase tracking-widest text-muted-foreground">
          Software Engineer
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Hi, I’m <span className="text-primary">Victoria Muwanguzi</span>.
          <br />
          I build modern web applications.
        </h1>

        {/* Description */}
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          I specialize in building scalable systems using Next.js, Prisma,
          and modern UI technologies. I turn ideas into real, working products.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 pt-4">
          <Button size="lg" asChild>
            <Link href="#projects">View Projects</Link>
          </Button>

          <Button variant="outline" size="lg" asChild>
            <Link href="#contact">Contact Me</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

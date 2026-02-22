"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ModeToggle } from "../theme-toggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="section-shell">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 md:px-6 ${
            scrolled
              ? "surface-glass"
              : "border-border/70 bg-background/55 backdrop-blur-md"
          }`}
        >
          <Link href="/" className="text-base font-semibold tracking-tight md:text-lg">
            Victoria
            <span className="text-primary">.dev</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-primary/12 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              asChild
              className="hidden rounded-full px-4 md:inline-flex"
            >
              <Link href="#contact">Hire Me</Link>
            </Button>
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

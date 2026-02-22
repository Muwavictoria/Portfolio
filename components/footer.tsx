import Link from "next/link";

const socialLinks = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/70 py-10">
      <div className="section-shell">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
          <p className="text-muted-foreground">
            &copy; {new Date().getFullYear()} Victoria Muwanguzi. Built with intention.
          </p>

          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full border border-transparent px-3 py-1.5 text-muted-foreground transition hover:border-border hover:bg-background/55 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

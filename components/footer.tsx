import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Victoria Muwanguzi. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm">
          <Link href="#">GitHub</Link>
          <Link href="#">LinkedIn</Link>
          <Link href="#">Twitter</Link>
        </div>
      </div>
    </footer>
  )
}

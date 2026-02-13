"use client";

import { useState, useEffect } from 'react'
import { Button } from '../ui/button';
import Link from 'next/link';
import { ModeToggle } from '../theme-toggle';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? "bg-background/80 backdrop-blur-md border-b"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link href="/" className="text-xl font-bold">
                    Victoria-Muwanguzi.dev
                </Link>

                {/* Nav */}
                <nav className="hidden md:flex gap-6">
                    <Link href="#about">About</Link>
                    <Link href="#projects">Projects</Link>
                    <Link href="#contact">Contact</Link>
                </nav>

                {/* CTA */}
                <Button size="sm">Hire Me</Button>

                <ModeToggle/>
            </div>

        </header>
    )
}

export default Header
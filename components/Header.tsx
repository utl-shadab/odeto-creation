"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { Menu, X, Search } from "lucide-react";
import Link from "next/link";

const navItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About us", href: "/about-us" },
    { label: "Bespoke", href: "/bespoke" },
    { label: "Contact us", href: "/contact-us" },
];

export default function Header() {
    const headerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const tl = useRef<gsap.core.Timeline | null>(null);

    const [open, setOpen] = useState(false);
    useEffect(() => {
        gsap.from(headerRef.current, {
            y: -40,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
        });
    }, []);

    // Mobile menu animation
    useEffect(() => {
        if (!menuRef.current) return;

        tl.current = gsap.timeline({ paused: true });
        tl.current
            .fromTo(
                menuRef.current,
                { y: "-100%", opacity: 0 },
                { y: "0%", opacity: 1, duration: 0.6, ease: "power4.out" }
            )
            .from(
                ".mobile-link",
                {
                    y: 20,
                    opacity: 0,
                    stagger: 0.08,
                    duration: 0.4,
                    ease: "power3.out",
                },
                "-=0.3"
            );
    }, []);

    useEffect(() => {
        if (!tl.current) return;
        open ? tl.current.play() : tl.current.reverse();
    }, [open]);

    return (
        <>
            <header
                ref={headerRef}
                className="fixed top-0 left-0 w-full bg-white z-150"
            >
                <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">

                    <div className="flex items-center">
                        <Image
                            src="/images/logo.png"
                            alt="Logo"
                            width={50}
                            height={50}
                            priority
                        />
                    </div>


                    <nav className="hidden md:flex items-center gap-12 text-[15px] text-black font-light">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="hover:opacity-60 transition-opacity"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>


                    <div className="flex items-center  gap-4">
                        <Search color="#000000" size={18} strokeWidth={1.5} />

                        {/* Hamburger */}
                        <button
                            className="md:hidden"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                        >
                            <Menu size={24} color="#000000" />
                        </button>
                    </div>
                </div>
            </header>

            {/* MOBILE MENU */}
            <div
                ref={menuRef}
                className="fixed inset-0 bg-white z-60 md:hidden"
            >

                <div className="h-20 px-6 flex items-center justify-between">
                    <Image src="/images/logo.png" alt="Logo" width={50}
                        height={50} />
                    <button
                        onClick={() => setOpen(false)}
                        aria-label="Close menu"
                    >
                        <X size={26} color="#000000" />
                    </button>
                </div>

                
                <nav className="flex flex-col items-center justify-center text-black h-[calc(100vh-88px)] gap-8 text-4xl font-light">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="mobile-link"
                            onClick={() => setOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </>
    );
}

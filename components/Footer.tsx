"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Footer() {
    const footerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".footer-col", {
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: "power4.out",
                stagger: 0.15,
            });
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer ref={footerRef} className="w-full bg-[#3b2a1e] text-white">
            <div className="mx-auto max-w-7xl px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="footer-col">
                    <Image
                        src="/images/footer-logo.png"
                        alt="ODETOCREATION"
                        width={130}
                        height={130}
                        priority
                    />
                    
                </div>

                <div className="footer-col">
                    <h4 className="text-xl mb-6">Join our newsletter</h4>
                    <div className="flex items-center gap-4 border-b border-white/60 pb-2">
                        <input
                            type="email"
                            placeholder="Enter your mail address"
                            className="bg-transparent flex-1 outline-none placeholder:text-white/70"
                        />
                        <ArrowRight className="w-5 h-5" />
                    </div>
                </div>

                <div className="footer-col">
                    <h4 className="text-xl mb-6">Quick links</h4>
                    <ul className="space-y-3 text-white/90">
                        {["Products", "Bespoke", "About us", "Contact us"].map((item) => (
                            <li key={item}>
                                <Link href="#" className="hover:opacity-70 transition-opacity">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="text-xl mb-6">Follow us</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                            <span>Instagram</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span>Facebook</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span>Pinterest</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span>Linked-in</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t bg-white border-white/20">
                <div className="mx-auto max-w-7xl px-6 py-6 flex text-black flex-col md:flex-row items-center justify-between gap-4 text-sm ">
                    <span>©2025 All right reserve</span>

                    <span>
                        Credits:{" "}
                        <Link href="#" className="underline text-blue-600 underline-offset-4">
                            ThSparksMedia
                        </Link>
                    </span>

                    <div className="flex gap-6 text-black">
                        <Link href="#">Terms of use</Link>
                        <Link href="#">Shipping policy</Link>
                        <Link href="#">Return & Refund policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

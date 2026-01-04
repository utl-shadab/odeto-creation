'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type DesignSectionProps = {
    title: string;
    description: string;
    imageSrc: string;
    textureSrc: string;
    leftBg: string;
    rightBg: string;
};

const DesignSection = ({
    title,
    description,
    imageSrc,
    textureSrc,
    leftBg,
    rightBg,
}: DesignSectionProps) => {
    return (
        <section className={`panel lg:h-screen flex flex-col lg:flex-row ${leftBg}`}>
            {/* LEFT */}
            <div className="w-full lg:w-1/2 flex flex-col p-6 sm:p-10 lg:p-16">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light italic text-black mb-6">
                    {title}
                </h2>

                <div className="relative flex-1 overflow-hidden rounded-xl">
                    <img
                        src={imageSrc}
                        alt={title}
                        className="parallax-image absolute inset-0 w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* RIGHT */}
            <div
                className={`w-full lg:w-1/2 flex flex-col p-6 sm:p-10 lg:p-16 ${rightBg} text-gray-100`}
            >
                <p className="text-anim text-base sm:text-lg leading-relaxed flex-1">
                    {description}
                </p>

                <div className="relative mt-8 h-40 sm:h-64 lg:h-full overflow-hidden ">
                    <img
                        src={textureSrc}
                        alt="Texture"
                        className="parallax-image absolute inset-0 w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default function OurCraft() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const panels = gsap.utils.toArray<HTMLElement>('.panel');
            panels.forEach((panel, i) => {
                panel.style.zIndex = String(100 + i);
            });

            ScrollTrigger.matchMedia({
                '(min-width: 1024px)': () => {
                    panels.forEach((panel, i) => {
                        if (i === 0 || i === panels.length - 1) return;

                        const prevPanel = panels[i - 1];
                        // PIN CURRENT PANEL
                        ScrollTrigger.create({
                            trigger: panel,
                            start: 'top top',
                            pin: true,
                            pinSpacing: false,
                            scrub: 1,
                            anticipatePin: 1,
                        });
                        // SCALE/FADE PREVIOUS PANEL
                        gsap.to(prevPanel, {
                            scale: 0.94,
                            opacity: 0.6,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: panel,
                                start: 'top bottom',
                                end: 'top top',
                                scrub: true,
                            },
                        });
                    });

                    // PARALLAX IMAGES
                    gsap.utils.toArray<HTMLElement>('.parallax-image').forEach((img) => {
                        gsap.to(img, {
                            yPercent: -18,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: img.closest('.panel')!,
                                scrub: true,
                            },
                        });
                    });
                },
                // NO PINNED IN MOBILE VIEW
                '(max-width: 1023px)': () => {
                    ScrollTrigger.getAll().forEach((t) => t.kill());

                    gsap.utils.toArray<HTMLElement>('.parallax-image').forEach((img) => {
                        gsap.fromTo(
                            img,
                            { y: 0 },
                            {
                                y: -40,
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: img.closest('.panel')!,
                                    scrub: true,
                                },
                            }
                        );
                    });
                },
            });

            // TEXT APPEAR ANIMATIONS
            gsap.utils.toArray<HTMLElement>('.text-anim').forEach((text) => {
                gsap.fromTo(
                    text,
                    { opacity: 0, y: 32 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: text,
                            start: 'top 85%',
                        },
                    }
                );
            });
        },
        { scope: containerRef }
    );

    return (
        <div ref={containerRef} className="relative">
            <DesignSection
                title="Furniture Design."
                description="We design furniture that actually fits — your space, your style, and your mood swings."
                imageSrc="/images/furniture.jpg"
                textureSrc="/images/frsk.jpg"
                leftBg="bg-gray-100"
                rightBg="bg-gray-900"
            />

            <DesignSection
                title="Interior Design."
                description="We turn chaos into calm with thoughtful interiors that feel personal and functional."
                imageSrc="/images/interior.jpg"
                textureSrc="/images/skatch.avif"
                leftBg="bg-orange-50"
                rightBg="bg-amber-900"
            />

            <DesignSection
                title="Lighting Design."
                description="Lighting is the soul of a space — layered, warm, and intentional."
                imageSrc="/images/lighting.jpg"
                textureSrc="/images/ltsk.jpg"
                leftBg="bg-gray-300"
                rightBg="bg-gray-800"
            />

            {/* FINAL SECTION */}
            <section className="panel relative z-120 lg:h-screen flex flex-col lg:flex-row bg-white">
                <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-16 flex flex-col justify-center">
                    <p className="text-anim text-black text-base sm:text-lg mb-6">
                        At Ode to Creation, design is not just what we do — it’s how we see the world.
                    </p>
                    <p className="text-anim text-black text-base sm:text-lg mb-6">
                        Inspired by Rajasthan’s timeless architecture and honest materials.
                    </p>
                    <p className="text-anim text-black text-base sm:text-lg">
                        Every curve, grain, and joint speaks of intention.
                    </p>
                </div>

                <div className="w-full lg:w-1/2 relative overflow-hidden min-h-[60svh] lg:min-h-full">
                    <img
                        src="/images/blue-city.jpg"
                        alt="Architecture"
                        className="parallax-image absolute inset-0 w-full h-full object-cover"
                    />

                    <h2 className="absolute inset-0 flex items-center justify-center text-4xl sm:text-5xl lg:text-8xl font-light italic text-white pointer-events-none">
                        Intention.
                    </h2>
                </div>
            </section>
        </div>
    );
}

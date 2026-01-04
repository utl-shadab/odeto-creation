"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Newsletter() {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.6,
          ease: "power4.out",
          delay: 0.4,
        }
      );

      gsap.from(textRef.current, {
        opacity: 0,
        scale: 0.92,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.4,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/news.jpg"
          alt="Newsletter background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24 sm:pt-28 pb-40 text-center">
        <h2
          ref={textRef}
          className="
            font-light
            tracking-wide
            text-transparent
            bg-clip-text
            text-[42px]
            sm:text-[56px]
            md:text-[72px]
            lg:text-[88px]
            xl:text-[120px]
          "
          style={{
            backgroundImage: "url(/images/wood.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            clipPath: "inset(0 0 100% 0)",
          }}
        >
          Fresh from OTC
        </h2>

        <p className="mt-6 text-base sm:text-lg leading-relaxed text-black max-w-2xl mx-auto">
          Fresh designs straight from the workshop.
          <br className="hidden sm:block" />
          Still smelling like sawdust and big ideas.
        </p>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-20">
          <Link
            href="#"
            className="
              relative
              inline-flex
              items-center
              justify-center
              rounded-full
              px-8
              py-3
              text-white
              text-sm
              overflow-hidden
              shadow-[0_2px_4px_rgba(0,0,0,0.25)]
            "
          >
            <span
              className="absolute inset-0"
              style={{
                backgroundImage: "url(/images/wood.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <span className="relative z-10">click here</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

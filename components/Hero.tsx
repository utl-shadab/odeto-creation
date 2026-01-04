"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
        },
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

      gsap.to(imageRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        h-[calc(100vh-88px)]
        mt-19.5
        overflow-hidden
      "
    >
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Craft hero"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <h1
          ref={textRef}
          className="
            text-center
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
          Our Craft and Creation
        </h1>
      </div>
    </section>
  );
}

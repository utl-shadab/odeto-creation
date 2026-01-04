"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronRight } from "lucide-react";

export default function HotProduct() {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".hot-col", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
    });

    gsap.to(marqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      ease: "none",
      duration: 25,
    });
  }, []);

  return (
    <section ref={containerRef} className="w-full border-t border-black bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-4 border-b border-black">
        
        {/* LEFT TITLE */}
        <div className="hot-col p-8 border-b lg:border-b-0 lg:border-r border-black">
          <h2 className="text-4xl text-black sm:text-5xl lg:text-6xl font-light leading-tight tracking-wide">
            WHAT&apos;S<br />HOT
          </h2>
        </div>

        {/* PRODUCT 1 */}
        <div className="hot-col p-8 border-b lg:border-b-0 lg:border-r border-black flex flex-col items-center">
          <Image src="/images/perennial.png" alt="Perennial chair" width={300} height={400} />
          <h4 className="mt-6 text-base text-black font-medium">Perennial</h4>
          <p className="text-sm text-black">accent chair</p>
        </div>

        {/* PRODUCT 2 */}
        <div className="hot-col p-8 border-b lg:border-b-0 lg:border-r border-black flex flex-col items-center">
          <Image src="/images/pilgrim.png" alt="Pilgrim table" width={300} height={400} />
          <h4 className="mt-6 text-base text-black font-medium">Pilgrim</h4>
          <p className="text-sm text-black">side table</p>
        </div>

        {/* PRODUCT 3 */}
        <div className="hot-col relative p-8 flex flex-col items-center">
          <Image src="/images/yucca.png" alt="Yucca chair" width={300} height={400} />
          <h4 className="mt-6 text-base text-black font-medium">Yucca</h4>
          <p className="text-sm text-black">accent chair</p>

          <Link
            href="/products"
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black w-14 h-14 flex items-center justify-center"
          >
            <ChevronRight className="text-white" />
          </Link>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="overflow-hidden border-b border-black">
        <div ref={marqueeRef} className="flex whitespace-nowrap py-4 text-black text-xl tracking-wide">
          <span className="mx-6">Furniture . Light . Space. One language – ours ●</span>
          <span className="mx-6">Furniture . Light . Space. One language – ours ●</span>
          <span className="mx-6">Furniture . Light . Space. One language – ours ●</span>
        </div>
      </div>
    </section>
  );
}

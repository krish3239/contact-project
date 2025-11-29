import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Page2 from "../Page2/Page2";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Page1 = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 768;
      const scrollDistance = isMobile ? 800 : 1800;

      gsap.fromTo(
        textRef.current,
        {
          x: window.innerWidth * 0.25, // start slightly right
        },
        {
          x: -window.innerWidth * 0.75, // move left but keep it visible longer
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: `+=${scrollDistance}`,
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <div className="overflow-x-hidden">
      {/* PAGE 1 */}
      <section
        ref={sectionRef}
        className="relative h-screen flex items-center justify-center overflow-hidden 
                   bg-gradient-to-br from-black via-[#050816] to-[#020617]"
      >
        {/* soft gradient blobs like Apple-style */}
        <div className="pointer-events-none absolute inset-0">
          {/* top-right blob */}
          <div className="absolute -top-32 right-[-10%] w-[420px] h-[420px] rounded-full 
                          bg-purple-500/40 blur-3xl mix-blend-screen animate-pulse" />
          {/* left-side blob */}
          <div className="absolute left-[-10%] top-1/3 w-[520px] h-[520px] rounded-full 
                          bg-blue-500/40 blur-3xl mix-blend-screen" />
          {/* bottom glow */}
          <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 
                          w-[600px] h-[600px] rounded-full bg-emerald-500/30 blur-3xl opacity-70" />
        </div>

        {/* subtle SVG lines / curve in background */}
        <svg
          className="pointer-events-none absolute inset-0 opacity-25"
          viewBox="0 0 1440 900"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="strokeGradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>
          <path
            d="M-50 650 C 200 500, 450 700, 700 540 C 900 420, 1150 520, 1500 430"
            fill="none"
            stroke="url(#strokeGradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-100 500 C 150 350, 450 420, 750 360 C 1000 310, 1250 350, 1550 260"
            fill="none"
            stroke="url(#strokeGradient)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>

        {/* noisy texture on top for premium feel (optional, remove if no noise.png) */}
        {/* <div className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] opacity-[0.06]" /> */}

        {/* SCROLLING TEXT */}
        <div
          ref={textRef}
          className="relative text-white font-bold whitespace-nowrap 
                     text-[80px] sm:text-[130px] md:text-[180px] lg:text-[260px] xl:text-[340px]
                     drop-shadow-[0_0_40px_rgba(0,0,0,0.8)]"
        >
          Resonate CX
        </div>
      </section>
       <Page2/>
    </div>
  );
};

export default Page1;

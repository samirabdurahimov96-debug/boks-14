"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { BayStatusItem, HeroContent } from "@/types/domain";

interface HeroSectionProps {
  hero: HeroContent;
  bays: BayStatusItem[];
}

const BAY_DOT_COLOR: Record<BayStatusItem["status"], string> = {
  free: "bg-[#1E6F4E]",
  busy: "bg-[#A8541A]",
  diagnostics: "bg-[#1B4DFF]",
};

export function HeroSection({ hero, bays }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      desktopVideoRef.current?.pause();
      mobileVideoRef.current?.pause();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-photo", {
        scale: 1.04,
        duration: 0.85,
        clearProps: "transform",
      })
        .from(
          ".hero-title-reveal",
          {
            yPercent: 105,
            duration: 0.7,
            clearProps: "transform",
          },
          0.04
        )
        .from(
          ".hero-stagger",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          0.18
        )
        .from(
          ".hero-bays",
          {
            y: 14,
            opacity: 0,
            duration: 0.48,
            clearProps: "transform,opacity",
          },
          0.26
        );

      gsap.fromTo(
        ".hero-photo-scrub",
        { yPercent: 0, scale: 1 },
        {
          yPercent: 6,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-[#EFEFED] border-b border-[#16181A]/[0.09] overflow-hidden"
    >
      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hero-photo-scrub w-full h-full">
          <video
            ref={desktopVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.imageUrl}
            aria-label="Видео работы диагностического и ремонтного цеха Бокс 14"
            className="hero-photo w-full h-full object-cover object-right"
          >
            <source src="/videos/hero-workshop.mp4" type="video/mp4" />
          </video>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #EFEFED 0%, #EFEFED 40%, rgba(239,239,237,0.88) 54%, rgba(239,239,237,0.22) 78%, rgba(239,239,237,0.08) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(239,239,237,0) 0%, rgba(239,239,237,0.9) 100%)",
          }}
        />
      </div>

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-8 pt-12 pb-8 lg:pt-24 lg:pb-10 min-h-[calc(100vh-64px)] lg:min-h-[680px] flex flex-col justify-between gap-10">
        <div className="max-w-[600px]">
          <div className="overflow-hidden">
            <h1 className="hero-title-reveal text-[36px] sm:text-[44px] lg:text-[56px] leading-[1.06] tracking-[-0.025em] font-medium text-[#16181A]">
              {hero.title}
            </h1>
          </div>

          <p className="hero-stagger mt-5 text-[17px] lg:text-[18px] leading-[1.55] text-[#4B5057] max-w-[34rem]">
            {hero.subtitle}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#booking"
              className="group h-12 px-6 rounded-[10px] bg-[#1B4DFF] text-white text-[15px] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#143CD4] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-workshop"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-150 ease-workshop group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#services"
              className="h-12 px-6 rounded-[10px] bg-[#F8F8F6] text-[#16181A] border border-[#16181A]/[0.12] text-[15px] font-medium inline-flex items-center justify-center hover:bg-[#E4E5E2] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-workshop"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:hidden rounded-2xl overflow-hidden border border-[#16181A]/[0.09] bg-[#E4E5E2] aspect-[16/9]">
          <video
            ref={mobileVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.imageUrl}
            aria-label="Видео работы цеха Бокс 14"
            className="w-full h-full object-cover object-center"
          >
            <source src="/videos/hero-workshop.mp4" type="video/mp4" />
          </video>
        </div>

        <div
          data-testid="bay-status-bar"
          className="hero-bays bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-3 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {bays.map((bay) => (
            <div
              key={bay.id}
              className="px-3 py-2.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.06] flex items-center justify-between gap-2"
            >
              <span className="font-mono text-[12px] text-[#6F757D] tabular-nums">
                {bay.label}
              </span>
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#16181A] tabular-nums">
                <span className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  {bay.status === "free" && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 2.2], opacity: [0.45, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 rounded-full bg-[#1E6F4E]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative w-1.5 h-1.5 rounded-full ${BAY_DOT_COLOR[bay.status]}`}
                  />
                </span>
                {bay.statusText}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

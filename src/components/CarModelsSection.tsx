"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import { CAR_CLASS_MULTIPLIER, formatUzs } from "@/lib/format";
import type { CarModelCard } from "@/types/domain";

interface CarModelsSectionProps {
  models: CarModelCard[];
  selectedModelId: string | null;
  onSelectModel: (card: CarModelCard) => void;
}

export function CarModelsSection({
  models,
  selectedModelId,
  onSelectModel,
}: CarModelsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".car-model-card", {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="models"
      ref={sectionRef}
      className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-[#16181A]/[0.09]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-[28px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] font-medium text-[#16181A]">
            Обслуживаемые модели
          </h2>
          <p className="mt-3 text-[15px] lg:text-[16px] text-[#4B5057] max-w-[40rem]">
            Нажмите на автомобиль, чтобы пересчитать прайс под его класс и подставить модель в заявку
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {models.map((item) => {
          const isSelected = selectedModelId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-testid={`car-card-${item.id}`}
              aria-pressed={isSelected}
              onClick={() => onSelectModel(item)}
              className={`car-model-card group relative aspect-[16/10] w-full rounded-2xl overflow-hidden text-left bg-[#16181A] border transition-[border-color,box-shadow] duration-200 ease-workshop ${
                isSelected
                  ? "border-[#1B4DFF] ring-2 ring-[#1B4DFF] ring-offset-2 ring-offset-[#EFEFED]"
                  : "border-[#16181A]/[0.12] hover:border-[#16181A]/[0.28]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={`${item.model} на обслуживании в цехе Бокс 14`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-workshop group-hover:scale-[1.04]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(22,24,26,0.06) 0%, rgba(22,24,26,0.28) 46%, rgba(22,24,26,0.88) 100%)",
                }}
              />

              <div className="relative h-full p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#16181A]/80 text-[#F8F8F6] text-[12px]">
                    {CAR_CLASS_MULTIPLIER[item.carClass].shortLabel}
                  </span>

                  {isSelected && (
                    <span className="px-2.5 py-1 rounded-md bg-[#1B4DFF] text-white text-[12px] font-medium inline-flex items-center gap-1">
                      <Check size={13} strokeWidth={1.5} />
                      Выбрано
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-[20px] leading-[1.2] font-medium text-[#F8F8F6]">
                    {item.model}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#E4E5E2]/85">
                    {item.serviceNote}
                  </p>
                  <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] font-medium text-[#F8F8F6] tabular-nums">
                      от {formatUzs(item.fromPriceUzs)}
                    </span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-[#F8F8F6] transition-transform duration-150 ease-workshop group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

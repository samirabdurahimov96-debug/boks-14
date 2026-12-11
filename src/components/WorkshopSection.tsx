"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Camera,
  FileCheck2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { formatUzs } from "@/lib/format";
import type { GuaranteeItem, PromoOffer } from "@/types/domain";

interface WorkshopSectionProps {
  guarantees: GuaranteeItem[];
  promos: PromoOffer[];
  onSelectPromo: (promoTitle: string, priceUzs: number) => void;
}

const GUARANTEE_ICONS = [FileCheck2, ShieldCheck, Camera, Zap];

const WORKSHOP_STATS = [
  { id: "stat-bays", target: 4, suffix: "", label: "Подъёмных поста в работе" },
  { id: "stat-warranty", target: 12, suffix: " мес", label: "Гарантия по заказ-наряду" },
  { id: "stat-points", target: 28, suffix: "", label: "Точек проверки ходовой" },
];

export function WorkshopSection({
  guarantees,
  promos,
  onSelectPromo,
}: WorkshopSectionProps) {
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
      gsap.from(".workshop-photo-frame", {
        clipPath: "inset(8% 0% 0% 0%)",
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "clipPath",
        scrollTrigger: {
          trigger: root,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".workshop-photo-img", {
        scale: 1.07,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 84%",
          once: true,
        },
      });

      const statEls = root.querySelectorAll<HTMLElement>("[data-stat-target]");
      statEls.forEach((el) => {
        const target = Number(el.dataset.statTarget || "0");
        const suffix = el.dataset.statSuffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      gsap.from(".workshop-guarantee", {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".workshop-guarantees-grid",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".workshop-promo", {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".workshop-promos-card",
          start: "top 86%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-[#16181A]/[0.09]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="text-[28px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] font-medium text-[#16181A]">
              Оснащение цеха и гарантии работ
            </h2>
            <p className="mt-3 text-[15px] lg:text-[16px] text-[#4B5057] max-w-[38rem]">
              Работаем с калиброванным инструментом, стендовой диагностикой и прозрачным отчётом по каждой детали
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-5">
            {WORKSHOP_STATS.map((stat) => (
              <div key={stat.id}>
                <span
                  data-testid={stat.id}
                  data-stat-target={stat.target}
                  data-stat-suffix={stat.suffix}
                  className="block font-mono text-[26px] sm:text-[30px] leading-none font-medium text-[#16181A] tabular-nums"
                >
                  {stat.target}
                  {stat.suffix}
                </span>
                <span className="mt-2 block text-[12px] sm:text-[13px] text-[#4B5057] leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <figure className="bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-3">
              <div className="workshop-photo-frame rounded-lg overflow-hidden aspect-[4/3] bg-[#E4E5E2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/diagnostics-bay.png"
                  alt="Сканер OBD-II подключённый к моторному отсеку автомобиля в цехе Бокс 14"
                  className="workshop-photo-img w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1 text-[13px] text-[#4B5057]">
                Стендовая и дилерская диагностика OBD-II
              </figcaption>
            </figure>

            <figure className="bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-3">
              <div className="workshop-photo-frame rounded-lg overflow-hidden aspect-[4/3] bg-[#E4E5E2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/chassis-service.png"
                  alt="Вентилируемый тормозной диск, стойка подвески и динамометрический ключ на коврике цеха"
                  className="workshop-photo-img w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1 text-[13px] text-[#4B5057]">
                Протяжка узлов подвески по регламенту моментов
              </figcaption>
            </figure>
          </div>

          <div className="workshop-guarantees-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guarantees.map((item, idx) => {
              const Icon = GUARANTEE_ICONS[idx % GUARANTEE_ICONS.length];
              return (
                <div
                  key={item.id}
                  className="workshop-guarantee group relative overflow-hidden bg-[#F8F8F6] border border-[#16181A]/[0.09] hover:border-[#16181A]/[0.22] rounded-2xl p-5 transition-colors duration-200 ease-workshop"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 inset-y-0 w-[2px] bg-[#1B4DFF] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-workshop"
                  />
                  <div className="w-9 h-9 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.08] text-[#16181A] group-hover:bg-[#1B4DFF] group-hover:text-white group-hover:border-[#1B4DFF] flex items-center justify-center transition-colors duration-200 ease-workshop">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 text-[15px] font-medium text-[#16181A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#4B5057]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="workshop-promos-card lg:col-span-5 bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-6 sm:p-8">
          <h3 className="text-[20px] font-medium text-[#16181A]">
            Пакетные предложения в сумах
          </h3>
          <p className="mt-2 text-[14px] text-[#4B5057]">
            Готовые комплексы проверки и обслуживания с фиксированной ценой
          </p>

          <div className="mt-6 divide-y divide-[#16181A]/[0.08]">
            {promos.map((promo) => (
              <div
                key={promo.id}
                className="workshop-promo py-5 px-3 -mx-3 rounded-xl first:pt-3 hover:bg-[#EFEFED]/75 transition-colors duration-150"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-[15px] font-medium text-[#16181A]">
                    {promo.title}
                  </h4>
                  <div className="text-right shrink-0">
                    <span className="block font-mono text-[15px] font-medium text-[#1B4DFF] tabular-nums">
                      {formatUzs(promo.priceUzs)}
                    </span>
                    {promo.oldPriceUzs && (
                      <span className="block font-mono text-[12px] text-[#6F757D] line-through tabular-nums">
                        {formatUzs(promo.oldPriceUzs)}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-[13px] leading-[1.5] text-[#4B5057]">
                  {promo.condition}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPromo(promo.title, promo.priceUzs)}
                  className="group mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#16181A] hover:text-[#1B4DFF] transition-colors duration-150"
                >
                  <span>Выбрать пакет для записи</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.5}
                    className="transition-transform duration-150 ease-workshop group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

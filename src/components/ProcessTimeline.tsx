"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  {
    num: "01",
    title: "Приёмка и осмотр",
    description:
      "Фиксируем жалобы, считываем историю обслуживания и проверяем внешние следы до заезда на пост.",
  },
  {
    num: "02",
    title: "Инструментальная диагностика",
    description:
      "Подключаем сканер OBD-II, проверяем подвеску, утечки и узлы под нагрузкой без угадывания.",
  },
  {
    num: "03",
    title: "Точная смета в сумах",
    description:
      "Отправляем перечень работ и запчастей с итоговой суммой в сумах. Ремонт начинается только после согласия.",
  },
  {
    num: "04",
    title: "Выдача с гарантией",
    description:
      "Проверяем момент затяжки, отдаём заказ-наряд и отправляем фотоотчёт заменённых узлов в Telegram.",
  },
];

export function ProcessTimeline() {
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
      gsap.fromTo(
        ".process-progress-bar",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.5,
          },
        }
      );

      gsap.from(".process-step", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 84%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-[#16181A]/[0.09]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="text-[28px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] font-medium text-[#16181A]">
          Порядок работы на посту
        </h2>
        <p className="text-[15px] text-[#4B5057] max-w-[30rem]">
          Четыре понятных этапа от заезда автомобиля до выдачи закрытого заказ-наряда
        </p>
      </div>

      <div className="mt-10 relative">
        <div
          aria-hidden="true"
          className="hidden lg:block relative h-px w-full bg-[#16181A]/[0.12] mb-8 overflow-hidden"
        >
          <div className="process-progress-bar absolute inset-0 bg-[#1B4DFF] origin-left" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <article
              key={step.num}
              className="process-step group relative overflow-hidden bg-[#F8F8F6] border border-[#16181A]/[0.09] hover:border-[#16181A]/[0.24] rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200 ease-workshop"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-[#1B4DFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-workshop"
              />
              <div>
                <span className="w-9 h-9 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.08] font-mono text-[13px] font-medium text-[#1B4DFF] flex items-center justify-center tabular-nums group-hover:bg-[#1B4DFF] group-hover:text-white group-hover:border-[#1B4DFF] transition-colors duration-200 ease-workshop">
                  {step.num}
                </span>
                <h3 className="mt-4 text-[18px] font-medium text-[#16181A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.55] text-[#4B5057]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { CAR_CLASS_MULTIPLIER, formatUzs } from "@/lib/format";
import type { CarClass, CarModelCard } from "@/types/domain";

interface CarModelsSectionProps {
  models: CarModelCard[];
  selectedModelId: string | null;
  onSelectModel: (card: CarModelCard) => void;
}

type FilterValue = "all" | CarClass;

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "Все" },
  { value: "sedan", label: "Седан" },
  { value: "crossover", label: "Кроссовер" },
  { value: "ev", label: "Электро / гибрид" },
];

interface CarModelCardItemProps {
  item: CarModelCard;
  index: number;
  isSelected: boolean;
  onSelect: (card: CarModelCard) => void;
}

function CarModelCardItem({
  item,
  index,
  isSelected,
  onSelect,
}: CarModelCardItemProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothRotateX = useSpring(tiltX, { stiffness: 240, damping: 24 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 240, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.16), transparent 65%)`;

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;
    tiltX.set(-normY * 7);
    tiltY.set(normX * 7);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const slotNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layout
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 900,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item)}
      data-testid={`car-card-${item.id}`}
      aria-pressed={isSelected}
      className={`group relative aspect-[16/10] w-full rounded-2xl overflow-hidden text-left bg-[#16181A] border transition-[border-color,box-shadow] duration-200 ease-workshop ${
        isSelected
          ? "border-[#1B4DFF] ring-2 ring-[#1B4DFF] ring-offset-2 ring-offset-[#EFEFED]"
          : "border-[#16181A]/[0.12] hover:border-[#16181A]/[0.35]"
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
            "linear-gradient(180deg, rgba(22,24,26,0.12) 0%, rgba(22,24,26,0.28) 44%, rgba(22,24,26,0.9) 100%)",
        }}
      />

      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        />
      )}

      <div className="relative h-full p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded-md bg-[#16181A]/80 font-mono text-[11px] text-[#F8F8F6] tabular-nums">
              {slotNumber}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#16181A]/80 text-[#F8F8F6] text-[12px]">
              {CAR_CLASS_MULTIPLIER[item.carClass].shortLabel}
            </span>
          </div>

          <AnimatePresence>
            {isSelected && (
              <motion.span
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="px-2.5 py-1 rounded-md bg-[#1B4DFF] text-white text-[12px] font-medium inline-flex items-center gap-1"
              >
                <Check size={13} strokeWidth={1.5} />
                Выбрано
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="transition-transform duration-300 ease-workshop group-hover:-translate-y-1">
          <h3 className="text-[20px] leading-[1.2] font-medium text-[#F8F8F6]">
            {item.model}
          </h3>
          <p className="mt-1 text-[13px] text-[#E4E5E2]/85">
            {item.serviceNote}
          </p>

          <div className="mt-3 relative pt-3 border-t border-white/15 flex items-center justify-between gap-2">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-[#1B4DFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-workshop"
            />
            <span className="font-mono text-[13px] font-medium text-[#F8F8F6] tabular-nums">
              от {formatUzs(item.fromPriceUzs)}
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="text-[12px] text-[#F8F8F6]/85 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-200 ease-workshop">
                Выбрать
              </span>
              <span className="w-7 h-7 rounded-md bg-white/15 group-hover:bg-[#1B4DFF] text-[#F8F8F6] inline-flex items-center justify-center transition-colors duration-200 ease-workshop">
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-200 ease-workshop group-hover:translate-x-0.5"
                />
              </span>
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export function CarModelsSection({
  models,
  selectedModelId,
  onSelectModel,
}: CarModelsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filteredModels = useMemo(() => {
    if (filter === "all") return models;
    return models.filter((m) => m.carClass === filter);
  }, [filter, models]);

  return (
    <section
      id="models"
      className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-[#16181A]/[0.09]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h2 className="text-[28px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] font-medium text-[#16181A]">
            Обслуживаемые модели
          </h2>
          <p className="mt-3 text-[15px] lg:text-[16px] text-[#4B5057] max-w-[40rem]">
            Нажмите на автомобиль, чтобы пересчитать прайс под его класс и подставить модель в заявку
          </p>
        </div>

        <div
          role="group"
          aria-label="Фильтр моделей по классу"
          className="inline-flex flex-wrap p-1 rounded-xl bg-[#E4E5E2] border border-[#16181A]/[0.08] self-start"
        >
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                data-testid={`models-filter-${f.value}`}
                onClick={() => setFilter(f.value)}
                className={`relative h-9 px-3.5 rounded-lg text-[13px] font-medium transition-colors duration-150 ease-workshop ${
                  active
                    ? "text-[#F8F8F6]"
                    : "text-[#4B5057] hover:text-[#16181A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="models-filter-pill"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-lg bg-[#16181A]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredModels.map((item, idx) => (
            <CarModelCardItem
              key={item.id}
              item={item}
              index={idx}
              isSelected={selectedModelId === item.id}
              onSelect={onSelectModel}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

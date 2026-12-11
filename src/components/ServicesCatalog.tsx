"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { Check, Clock, Plus, ShieldCheck, X } from "lucide-react";
import {
  CAR_CLASS_MULTIPLIER,
  adjustPriceForCarClass,
  formatDuration,
  formatUzs,
} from "@/lib/format";
import type {
  CarClass,
  ServiceCategoryDTO,
  ServiceItemDTO,
} from "@/types/domain";

interface ServicesCatalogProps {
  categories: ServiceCategoryDTO[];
  carClass: CarClass;
  onCarClassChange: (next: CarClass) => void;
  selectedIds: string[];
  onToggleService: (serviceId: string) => void;
  onClearSelected: () => void;
  onTransferToBooking: (summaryText: string, totalUzs: number) => void;
}

function AnimatedUzsCounter({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startValue = prevValueRef.current;
    prevValueRef.current = value;
    const controls = animate(startValue, value, {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span className="tabular-nums">{formatUzs(displayValue)}</span>;
}

export function ServicesCatalog({
  categories,
  carClass,
  onCarClassChange,
  selectedIds,
  onToggleService,
  onClearSelected,
  onTransferToBooking,
}: ServicesCatalogProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const allServices = useMemo(
    () =>
      categories.flatMap((cat) =>
        cat.services.filter((srv) => srv.isActive)
      ),
    [categories]
  );

  const visibleServices = useMemo(() => {
    if (activeCategoryId === "all") return allServices;
    const cat = categories.find((c) => c.id === activeCategoryId);
    return cat ? cat.services.filter((s) => s.isActive) : allServices;
  }, [activeCategoryId, allServices, categories]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const selectedServices: ServiceItemDTO[] = useMemo(
    () => allServices.filter((s) => selectedSet.has(s.id)),
    [allServices, selectedSet]
  );

  const totalUzs = useMemo(
    () =>
      selectedServices.reduce(
        (sum, s) => sum + adjustPriceForCarClass(s.priceUzs, carClass),
        0
      ),
    [selectedServices, carClass]
  );

  const totalMinutes = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.durationMin, 0),
    [selectedServices]
  );

  const tabs = useMemo(
    () => [
      { id: "all", name: "Все работы" },
      ...categories.map((c) => ({ id: c.id, name: c.name })),
    ],
    [categories]
  );

  const handleApplyToForm = () => {
    const summary = selectedServices
      .map(
        (s) =>
          `${s.name} (${formatUzs(adjustPriceForCarClass(s.priceUzs, carClass))})`
      )
      .join(", ");
    onTransferToBooking(summary, totalUzs);
  };

  return (
    <section
      id="services"
      className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-[#16181A]/[0.09]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h2 className="text-[28px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] font-medium text-[#16181A]">
            Услуги и расчёт стоимости в сумах
          </h2>
          <p className="mt-3 text-[15px] lg:text-[16px] text-[#4B5057] max-w-[42rem]">
            Выберите класс автомобиля и отметьте нужные операции, чтобы получить предварительную смету и время на подъёмнике
          </p>
        </div>

        <div
          role="group"
          aria-label="Класс автомобиля"
          className="inline-flex p-1 rounded-xl bg-[#E4E5E2] border border-[#16181A]/[0.08] self-start"
        >
          {(["sedan", "crossover", "ev"] as CarClass[]).map((cls) => {
            const active = carClass === cls;
            return (
              <button
                key={cls}
                type="button"
                onClick={() => onCarClassChange(cls)}
                className={`relative h-9 px-3.5 rounded-lg text-[13px] font-medium transition-colors duration-150 ease-workshop ${
                  active
                    ? "text-[#16181A]"
                    : "text-[#4B5057] hover:text-[#16181A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="car-class-indicator"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-lg bg-[#F8F8F6] border border-[#16181A]/[0.09]"
                  />
                )}
                <span className="relative z-10">
                  {CAR_CLASS_MULTIPLIER[cls].shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = activeCategoryId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategoryId(tab.id)}
              className={`relative h-9 px-4 rounded-lg text-[14px] font-medium transition-colors duration-150 ease-workshop ${
                active
                  ? "text-[#F8F8F6]"
                  : "text-[#4B5057] bg-[#F8F8F6] border border-[#16181A]/[0.08] hover:bg-[#E4E5E2]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="service-tab-indicator"
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-lg bg-[#16181A]"
                />
              )}
              <span className="relative z-10">{tab.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col lg:flex-row items-start gap-8">
        <div
          key={activeCategoryId}
          className="w-full flex-1 bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl divide-y divide-[#16181A]/[0.08] overflow-hidden"
        >
          {visibleServices.map((srv, idx) => {
            const adjustedPrice = adjustPriceForCarClass(srv.priceUzs, carClass);
            const isSelected = selectedSet.has(srv.id);

            return (
              <motion.div
                key={srv.id}
                data-testid={`service-row-${srv.slug}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.03, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-150 ease-workshop ${
                  isSelected ? "bg-[#E4E5E2]/65" : "hover:bg-[#EFEFED]/60"
                }`}
              >
                <AnimatePresence>
                  {isSelected && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      exit={{ scaleY: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1B4DFF] origin-top"
                    />
                  )}
                </AnimatePresence>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[16px] font-medium text-[#16181A]">
                      {srv.name}
                    </h3>
                    {srv.isPopular && (
                      <span className="px-2 py-0.5 rounded-md bg-[#E4E5E2] text-[12px] text-[#4B5057]">
                        Частый запрос
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.45] text-[#4B5057]">
                    {srv.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[12px] text-[#6F757D]">
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                      <Clock size={14} strokeWidth={1.5} />
                      {formatDuration(srv.durationMin)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck size={14} strokeWidth={1.5} />
                      Гарантия {srv.warrantyText}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <motion.span
                    key={`${srv.id}-${adjustedPrice}`}
                    initial={{ opacity: 0.45, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-[16px] font-medium text-[#16181A] tabular-nums min-w-[120px] sm:text-right"
                  >
                    {formatUzs(adjustedPrice)}
                  </motion.span>

                  <button
                    type="button"
                    onClick={() => onToggleService(srv.id)}
                    aria-pressed={isSelected}
                    className={`h-9 px-3.5 rounded-lg text-[13px] font-medium inline-flex items-center gap-2 active:scale-[0.98] transition-[background-color,color,transform] duration-150 ease-workshop ${
                      isSelected
                        ? "bg-[#1B4DFF] text-white hover:bg-[#143CD4]"
                        : "bg-[#EFEFED] text-[#16181A] border border-[#16181A]/[0.1] hover:bg-[#E4E5E2]"
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={isSelected ? "check" : "plus"}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center justify-center"
                      >
                        {isSelected ? (
                          <Check size={16} strokeWidth={1.5} />
                        ) : (
                          <Plus size={16} strokeWidth={1.5} />
                        )}
                      </motion.span>
                    </AnimatePresence>
                    <span>{isSelected ? "Выбрано" : "В расчёт"}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <aside
          id="calculator"
          data-testid="estimate-calculator"
          className="w-full lg:w-[360px] shrink-0 lg:sticky lg:top-24 bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#16181A]/[0.08]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[17px] font-medium text-[#16181A]">
                  Предварительная смета
                </h3>
                <motion.span
                  key={selectedServices.length}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="px-2 py-0.5 rounded-md bg-[#E4E5E2] font-mono text-[12px] text-[#16181A] tabular-nums"
                >
                  {selectedServices.length}
                </motion.span>
              </div>
              <p className="mt-0.5 text-[13px] text-[#6F757D]">
                {CAR_CLASS_MULTIPLIER[carClass].label}
              </p>
            </div>
            {selectedServices.length > 0 && (
              <button
                type="button"
                onClick={onClearSelected}
                className="text-[13px] text-[#6F757D] hover:text-[#16181A] transition-colors"
              >
                Сбросить
              </button>
            )}
          </div>

          {selectedServices.length === 0 ? (
            <p className="py-8 text-[14px] leading-[1.5] text-[#6F757D]">
              Отметьте нужные работы в списке слева, чтобы рассчитать ориентировочную стоимость в сумах.
            </p>
          ) : (
            <ul className="py-4 space-y-2.5 max-h-[260px] overflow-y-auto overflow-x-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                {selectedServices.map((srv) => (
                  <motion.li
                    key={srv.id}
                    layout
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="p-2.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.06] flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-[#16181A] leading-snug">
                        {srv.name}
                      </p>
                      <p className="mt-1 font-mono text-[12px] text-[#4B5057] tabular-nums">
                        {formatUzs(adjustPriceForCarClass(srv.priceUzs, carClass))}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleService(srv.id)}
                      aria-label={`Удалить ${srv.name}`}
                      className="w-7 h-7 rounded-md text-[#6F757D] hover:text-[#16181A] hover:bg-[#E4E5E2] inline-flex items-center justify-center shrink-0 transition-colors"
                    >
                      <X size={15} strokeWidth={1.5} />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}

          <div className="pt-4 border-t border-[#16181A]/[0.08] space-y-2">
            <div className="flex items-center justify-between text-[13px] text-[#4B5057]">
              <span>Время в цехе</span>
              <span className="font-mono tabular-nums text-[#16181A]">
                {totalMinutes > 0 ? formatDuration(totalMinutes) : "0 мин"}
              </span>
            </div>

            <div className="flex items-baseline justify-between pt-1">
              <span className="text-[14px] font-medium text-[#16181A]">
                Итого по смете
              </span>
              <span
                data-testid="calculator-total"
                className="font-mono text-[22px] font-medium text-[#1B4DFF]"
              >
                <AnimatedUzsCounter value={totalUzs} />
              </span>
            </div>

            <button
              type="button"
              onClick={handleApplyToForm}
              className="mt-4 h-11 w-full rounded-[10px] bg-[#1B4DFF] text-white text-[14px] font-medium hover:bg-[#143CD4] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-workshop"
            >
              {selectedServices.length > 0
                ? "Передать расчёт в заявку"
                : "Записаться без выбора услуг"}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

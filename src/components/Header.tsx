"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  phoneWorkshop: string;
}

const NAV_ITEMS = [
  { href: "#models", label: "Модели" },
  { href: "#services", label: "Услуги" },
  { href: "#calculator", label: "Калькулятор" },
  { href: "#process", label: "Этапы работ" },
  { href: "#contacts", label: "Контакты" },
];

export function Header({ phoneWorkshop }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#EFEFED] border-b border-[#16181A]/[0.09]">
      <div className="max-w-[1360px] mx-auto h-full px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-[#16181A] shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-lg bg-[#16181A] text-[#F8F8F6] font-mono text-[12px] font-medium flex items-center justify-center tabular-nums"
          >
            14
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.01em]">
            Бокс 14
          </span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#4B5057] hover:text-[#16181A] transition-colors duration-150 ease-workshop"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5 shrink-0">
          <span className="hidden xl:inline font-mono text-[13px] text-[#6F757D] tabular-nums">
            {phoneWorkshop}
          </span>
          <Link
            href="/tg"
            className="text-[14px] text-[#4B5057] hover:text-[#16181A] transition-colors duration-150 ease-workshop"
          >
            Telegram
          </Link>
          <Link
            href="/admin"
            className="text-[14px] text-[#4B5057] hover:text-[#16181A] transition-colors duration-150 ease-workshop"
          >
            Админ
          </Link>
          <a
            href="#booking"
            className="h-9 px-4 rounded-lg bg-[#16181A] text-[#F8F8F6] text-[14px] font-medium inline-flex items-center justify-center hover:bg-[#1B4DFF] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-workshop"
          >
            Записаться
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
          className="md:hidden w-9 h-9 rounded-lg border border-[#16181A]/[0.12] bg-[#F8F8F6] text-[#16181A] inline-flex items-center justify-center hover:bg-[#E4E5E2] transition-colors duration-150"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center"
            >
              {mobileOpen ? (
                <X size={18} strokeWidth={1.5} />
              ) : (
                <Menu size={18} strokeWidth={1.5} />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <motion.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ scaleX }}
        className="h-[2px] w-full bg-[#1B4DFF] origin-left pointer-events-none"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#F8F8F6] border-b border-[#16181A]/[0.1] px-6 py-4"
          >
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="h-10 px-2 rounded-lg text-[15px] font-medium text-[#16181A] flex items-center hover:bg-[#E4E5E2] transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
              <div className="my-2 border-t border-[#16181A]/[0.08]" />
              <div className="flex items-center justify-between px-2 py-1">
                <Link
                  href="/tg"
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] text-[#4B5057] hover:text-[#16181A]"
                >
                  Telegram Mini App
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] text-[#4B5057] hover:text-[#16181A]"
                >
                  Админ-панель
                </Link>
              </div>
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="mt-2 h-11 rounded-lg bg-[#1B4DFF] text-white text-[15px] font-medium inline-flex items-center justify-center"
              >
                Записаться на диагностику
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

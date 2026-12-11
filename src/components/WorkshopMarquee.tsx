"use client";

const MARQUEE_ITEMS = [
  "BMW",
  "Mercedes-Benz",
  "Диагностика ISTA",
  "Диагностика XENTRY",
  "АКПП ZF и 9G-Tronic",
  "Пневмоподвеска AIRMATIC",
  "3D развал-схождение",
  "Фиксированная смета в сумах",
  "Гарантия 12 месяцев",
  "Обслуживание BMW i и Mercedes-EQ",
];

export function WorkshopMarquee() {
  return (
    <div
      data-testid="workshop-marquee"
      aria-label="Специализация цеха Бокс 14"
      className="group bg-[#F8F8F6] border-b border-[#16181A]/[0.09] py-3.5 overflow-hidden select-none"
    >
      <div className="animate-workshop-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex items-center gap-8 pr-8 shrink-0"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-8 text-[13px] font-medium text-[#4B5057] whitespace-nowrap"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-[2px] bg-[#1B4DFF] shrink-0"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

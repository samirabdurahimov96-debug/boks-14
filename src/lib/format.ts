import type { CarClass } from "@/types/domain";

export const UZ_PHONE_REGEX = /^\+998\d{9}$/;

export const CAR_CLASS_MULTIPLIER: Record<
  CarClass,
  { label: string; shortLabel: string; factor: number }
> = {
  sedan: {
    label: "Седан и хэтчбек",
    shortLabel: "Седан",
    factor: 1.0,
  },
  crossover: {
    label: "Кроссовер и внедорожник",
    shortLabel: "Кроссовер",
    factor: 1.15,
  },
  ev: {
    label: "Электромобиль и гибрид",
    shortLabel: "Электро / гибрид",
    factor: 1.1,
  },
};

export function formatUzs(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  const grouped = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped} сум`;
}

export function adjustPriceForCarClass(
  basePriceUzs: number,
  carClass: CarClass
): number {
  const factor = CAR_CLASS_MULTIPLIER[carClass].factor;
  return Math.round((basePriceUzs * factor) / 5000) * 5000;
}

export function formatDuration(minutes: number): string {
  const safe = Math.max(10, Math.round(minutes));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hours === 0) return `${mins} мин`;
  if (mins === 0) return `${hours} ч`;
  return `${hours} ч ${mins} мин`;
}

export function normalizeUzPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("998")) {
    return `+${digits}`;
  }
  if (digits.length === 9) {
    return `+998${digits}`;
  }
  return null;
}

export function formatUzPhoneDisplay(raw: string): string {
  const normalized = normalizeUzPhone(raw);
  if (!normalized) return raw;
  const d = normalized.slice(4);
  return `+998 (${d.slice(0, 2)}) ${d.slice(2, 5)}-${d.slice(5, 7)}-${d.slice(7, 9)}`;
}

export function formatUzPhoneInput(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, "");
  if (!digitsOnly) return "";

  let local = digitsOnly;
  if (local.startsWith("998")) {
    local = local.slice(3);
  } else if (local.startsWith("8") && local.length > 9) {
    local = local.slice(1);
  }
  local = local.slice(0, 9);

  if (local.length === 0) {
    return "+998 ";
  }
  if (local.length <= 2) {
    return `+998 (${local}`;
  }
  if (local.length <= 5) {
    return `+998 (${local.slice(0, 2)}) ${local.slice(2)}`;
  }
  if (local.length <= 7) {
    return `+998 (${local.slice(0, 2)}) ${local.slice(2, 5)}-${local.slice(5)}`;
  }
  return `+998 (${local.slice(0, 2)}) ${local.slice(2, 5)}-${local.slice(5, 7)}-${local.slice(7, 9)}`;
}

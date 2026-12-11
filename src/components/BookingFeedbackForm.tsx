"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Clock, MapPin, Phone, Send } from "lucide-react";
import {
  CAR_CLASS_MULTIPLIER,
  formatUzPhoneInput,
  formatUzs,
  normalizeUzPhone,
} from "@/lib/format";
import type { CarClass, ContactInfo } from "@/types/domain";

interface BookingFeedbackFormProps {
  contacts: ContactInfo;
  carClass: CarClass;
  onCarClassChange: (next: CarClass) => void;
  prefilledCarModel?: string;
  prefilledSummary: string;
  prefilledTotalUzs: number;
  transferPulseKey?: number;
  liveApi?: boolean;
}

export function BookingFeedbackForm({
  contacts,
  carClass,
  onCarClassChange,
  prefilledCarModel = "",
  prefilledSummary,
  prefilledTotalUzs,
  transferPulseKey = 0,
  liveApi = false,
}: BookingFeedbackFormProps) {
  const [name, setName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [carModel, setCarModel] = useState(prefilledCarModel);
  const [serviceSummary, setServiceSummary] = useState(prefilledSummary);
  const [estimatedTotalUzs, setEstimatedTotalUzs] = useState(prefilledTotalUzs);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    id: string;
    telegramDelivered: boolean;
    preview: boolean;
  } | null>(null);

  useEffect(() => {
    if (prefilledCarModel) {
      setCarModel(prefilledCarModel);
    }
  }, [prefilledCarModel]);

  useEffect(() => {
    setServiceSummary(prefilledSummary);
    setEstimatedTotalUzs(prefilledTotalUzs);
  }, [prefilledSummary, prefilledTotalUzs]);

  const handlePhoneChange = (value: string) => {
    setPhoneInput(formatUzPhoneInput(value));
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Укажите имя от двух символов");
      return;
    }

    const normalizedPhone = normalizeUzPhone(phoneInput);
    if (!normalizedPhone) {
      setError("Введите номер в формате Узбекистана: +998 (XX) XXX-XX-XX");
      return;
    }

    const trimmedCar = carModel.trim();
    if (trimmedCar.length < 2) {
      setError("Укажите марку и модель автомобиля");
      return;
    }

    setSubmitting(true);
    try {
      if (!liveApi) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        setSubmittedInfo({
          id: "PREVIEW-14",
          telegramDelivered: false,
          preview: true,
        });
        return;
      }

      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: normalizedPhone,
          carModel: trimmedCar,
          carClass,
          serviceSummary:
            serviceSummary.trim() || "Первичная консультация и осмотр",
          estimatedTotalUzs: Math.max(0, Math.round(estimatedTotalUzs)),
          comment: comment.trim(),
          source: "WEB",
        }),
      });

      const payload = (await res.json()) as {
        id?: string;
        telegramDelivered?: boolean;
        error?: string;
      };

      if (!res.ok || !payload.id) {
        setError(payload.error || "Не удалось сохранить заявку");
        return;
      }

      setSubmittedInfo({
        id: payload.id,
        telegramDelivered: Boolean(payload.telegramDelivered),
        preview: false,
      });
      setName("");
      setPhoneInput("");
      setCarModel("");
      setComment("");
    } catch {
      setError("Ошибка сети при отправке заявки");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-[#16181A]/[0.09]"
    >
      <div
        id="contacts"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div>
            <h2 className="text-[28px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] font-medium text-[#16181A]">
              Запись и обратная связь
            </h2>
            <p className="mt-3 text-[15px] lg:text-[16px] text-[#4B5057]">
              Оставьте номер в формате +998, мастер-приёмщик подтвердит свободный пост и зафиксирует смету
            </p>
          </div>

          <div className="bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-[#4B5057] shrink-0 mt-0.5">
                <MapPin size={18} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[13px] text-[#6F757D]">Адрес цеха</p>
                <p className="text-[15px] font-medium text-[#16181A]">
                  {contacts.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-[#4B5057] shrink-0 mt-0.5">
                <Phone size={18} strokeWidth={1.5} />
              </span>
              <div className="space-y-1">
                <p className="text-[13px] text-[#6F757D]">Телефоны приёмки</p>
                <p className="font-mono text-[15px] font-medium text-[#16181A] tabular-nums">
                  {contacts.phoneWorkshop}
                </p>
                <p className="font-mono text-[14px] text-[#4B5057] tabular-nums">
                  {contacts.phoneMaster}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-[#4B5057] shrink-0 mt-0.5">
                <Clock size={18} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[13px] text-[#6F757D]">График работы</p>
                <p className="font-mono text-[14px] font-medium text-[#16181A] tabular-nums">
                  {contacts.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-[#4B5057] shrink-0 mt-0.5">
                <Send size={18} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[13px] text-[#6F757D]">Бот и Mini App</p>
                <p className="font-mono text-[14px] font-medium text-[#16181A]">
                  {contacts.telegramLabel}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 bg-[#F8F8F6] border border-[#16181A]/[0.09] rounded-2xl p-6 sm:p-8"
        >
          <AnimatePresence>
            {submittedInfo && (
              <motion.div
                data-testid="booking-success"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 p-4 rounded-xl bg-[#EFEFED] border border-[#1E6F4E]/30 flex items-start gap-3"
              >
                <CheckCircle2
                  size={18}
                  strokeWidth={1.5}
                  className="text-[#1E6F4E] shrink-0 mt-0.5"
                />
                <div className="text-[14px] text-[#16181A]">
                  <p className="font-medium">
                    {submittedInfo.preview
                      ? "Заявка проверена в режиме предпросмотра"
                      : "Заявка принята в работу"}
                  </p>
                  <p className="mt-1 text-[#4B5057]">
                    {submittedInfo.preview
                      ? "После подключения базы Neon и бота на следующем этапе эта форма запишет заявку в админ-панель и отправит уведомление в Telegram"
                      : submittedInfo.telegramDelivered
                        ? "Заявка сохранена в админ-панель и отправлена мастеру в Telegram-бот."
                        : "Заявка сохранена в админ-панель сервиса."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[13px] font-medium text-[#16181A] mb-1.5"
                >
                  Ваше имя
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Азиз Рахимов"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.12] text-[14px] text-[#16181A] placeholder:text-[#6F757D]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[13px] font-medium text-[#16181A] mb-1.5"
                >
                  Телефон (+998)
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="tel"
                  value={phoneInput}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="+998 (90) 123-45-67"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.12] font-mono text-[14px] text-[#16181A] placeholder:text-[#6F757D] tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-car"
                  className="block text-[13px] font-medium text-[#16181A] mb-1.5"
                >
                  Марка и модель авто
                </label>
                <input
                  id="booking-car"
                  type="text"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="BMW X5 G05 / Mercedes-Benz E 350"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.12] text-[14px] text-[#16181A] placeholder:text-[#6F757D]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-car-class"
                  className="block text-[13px] font-medium text-[#16181A] mb-1.5"
                >
                  Класс автомобиля
                </label>
                <select
                  id="booking-car-class"
                  value={carClass}
                  onChange={(e) => onCarClassChange(e.target.value as CarClass)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.12] text-[14px] text-[#16181A]"
                >
                  {(["sedan", "crossover", "ev"] as CarClass[]).map((cls) => (
                    <option key={cls} value={cls}>
                      {CAR_CLASS_MULTIPLIER[cls].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="booking-services"
                  className="text-[13px] font-medium text-[#16181A]"
                >
                  Работы и предварительная смета
                </label>
                {estimatedTotalUzs > 0 && (
                  <span className="font-mono text-[13px] font-medium text-[#1B4DFF] tabular-nums">
                    {formatUzs(estimatedTotalUzs)}
                  </span>
                )}
              </div>
              <motion.div
                key={transferPulseKey}
                animate={
                  transferPulseKey > 0
                    ? {
                        boxShadow: [
                          "0 0 0 2px #1B4DFF",
                          "0 0 0 0px rgba(27, 77, 255, 0)",
                        ],
                      }
                    : undefined
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-lg"
              >
                <input
                  id="booking-services"
                  type="text"
                  value={serviceSummary}
                  onChange={(e) => {
                    setServiceSummary(e.target.value);
                    if (!e.target.value.trim()) setEstimatedTotalUzs(0);
                  }}
                  placeholder="Замена масла, диагностика ходовой"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.12] text-[14px] text-[#16181A] placeholder:text-[#6F757D]"
                />
              </motion.div>
            </div>

            <div>
              <label
                htmlFor="booking-comment"
                className="block text-[13px] font-medium text-[#16181A] mb-1.5"
              >
                Комментарий или симптомы
              </label>
              <textarea
                id="booking-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Стук справа на неровностях, удобно заехать завтра в 10:00"
                className="w-full p-3.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.12] text-[14px] text-[#16181A] placeholder:text-[#6F757D] resize-y"
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[13px] text-[#B4232A] font-medium"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={submitting}
              className="h-12 w-full sm:w-auto px-7 rounded-[10px] bg-[#1B4DFF] text-white text-[15px] font-medium hover:bg-[#143CD4] disabled:opacity-60 active:scale-[0.98] transition-[background-color,transform,opacity] duration-150 ease-workshop"
            >
              {submitting ? "Отправка заявки" : "Отправить заявку в цех"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

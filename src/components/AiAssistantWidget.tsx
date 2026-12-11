"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, MessageSquare, X } from "lucide-react";
import { DEFAULT_PREVIEW_QA } from "@/lib/default-content";
import { formatUzs } from "@/lib/format";
import type { AiConfigDTO, ServiceCategoryDTO } from "@/types/domain";

interface AiAssistantWidgetProps {
  aiConfig: AiConfigDTO;
  categories: ServiceCategoryDTO[];
  liveApi?: boolean;
}

interface WidgetMessage {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
  sourceLabel?: string;
}

const SUGGESTED_QUESTIONS = [
  "Сколько стоит замена масла?",
  "Делаете диагностику BMW и Mercedes?",
  "Какие часы работы?",
  "Сколько стоит развал-схождение?",
];

function matchPreviewAnswer(
  question: string,
  categories: ServiceCategoryDTO[]
): { reply: string; sourceLabel: string } {
  const q = question.toLowerCase();

  for (const qa of DEFAULT_PREVIEW_QA) {
    if (qa.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
      return {
        reply: qa.answer,
        sourceLabel: "База знаний сервиса",
      };
    }
  }

  const flatServices = categories.flatMap((c) => c.services);
  const serviceHit = flatServices.find((srv) =>
    srv.name
      .toLowerCase()
      .split(/\s+/)
      .some((word) => word.length > 4 && q.includes(word))
  );

  if (serviceHit) {
    return {
      reply: `${serviceHit.name} стоит от ${formatUzs(serviceHit.priceUzs)} (длительность около ${serviceHit.durationMin} мин, гарантия ${serviceHit.warrantyText}). Записаться можно через форму на странице или по номеру +998 71 200-14-14.`,
      sourceLabel: "Прайс цеха",
    };
  }

  return {
    reply:
      "Могу подсказать стоимость работ в сумах, длительность ТО и свободные посты в «Бокс 14». Задайте вопрос по конкретной услуге, или оставьте телефон +998 в форме записи на странице.",
    sourceLabel: "Предпросмотр консультанта",
  };
}

export function AiAssistantWidget({
  aiConfig,
  categories,
  liveApi = false,
}: AiAssistantWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorToken, setVisitorToken] = useState<string>("web-guest");
  const [messages, setMessages] = useState<WidgetMessage[]>([
    {
      id: "welcome",
      role: "ASSISTANT",
      content: aiConfig.welcomeMessage,
      sourceLabel: "Консультант Бокс 14",
    },
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedVisitor = window.localStorage.getItem("boks14_visitor_token");
    const token =
      storedVisitor ||
      (typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `v-${Date.now()}`);
    if (!storedVisitor) {
      window.localStorage.setItem("boks14_visitor_token", token);
    }
    setVisitorToken(token);

    const savedSession = window.localStorage.getItem("boks14_chat_session_id");
    if (savedSession) {
      setSessionId(savedSession);
      if (liveApi) {
        fetch(`/api/assistant/history?sessionId=${encodeURIComponent(savedSession)}`)
          .then((r) => (r.ok ? r.json() : null))
          .then(
            (
              data: {
                messages?: Array<{
                  id: string;
                  role: "USER" | "ASSISTANT";
                  content: string;
                  source: string;
                }>;
              } | null
            ) => {
              if (data?.messages && data.messages.length > 0) {
                setMessages([
                  {
                    id: "welcome",
                    role: "ASSISTANT",
                    content: aiConfig.welcomeMessage,
                    sourceLabel: "Консультант Бокс 14",
                  },
                  ...data.messages.map((m) => ({
                    id: m.id,
                    role: m.role,
                    content: m.content,
                    sourceLabel:
                      m.role === "ASSISTANT"
                        ? m.source === "DB"
                          ? "База знаний сервиса"
                          : m.source === "ADMIN_EDITED"
                            ? "Ответ уточнён мастером"
                            : "ИИ-консультант"
                        : undefined,
                  })),
                ]);
              }
            }
          )
          .catch(() => {});
      }
    }
  }, [aiConfig.welcomeMessage, liveApi]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsgId = `u-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "USER", content: trimmed },
    ]);
    setInput("");
    setLoading(true);

    try {
      if (!liveApi) {
        await new Promise((resolve) => setTimeout(resolve, 260));
        const preview = matchPreviewAnswer(trimmed, categories);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "ASSISTANT",
            content: preview.reply,
            sourceLabel: preview.sourceLabel,
          },
        ]);
        return;
      }

      const res = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          visitorToken,
          message: trimmed,
          channel: "WEB",
        }),
      });

      const data = (await res.json()) as {
        sessionId?: string;
        reply?: string;
        source?: "DB" | "GEMINI" | "GROQ";
        messageId?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "ASSISTANT",
            content:
              data.error ||
              "Не удалось получить ответ консультанта. Позвоните в цех: +998 71 200-14-14.",
            sourceLabel: "Система",
          },
        ]);
        return;
      }

      if (data.sessionId && typeof window !== "undefined") {
        setSessionId(data.sessionId);
        window.localStorage.setItem("boks14_chat_session_id", data.sessionId);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: data.messageId || `a-${Date.now()}`,
          role: "ASSISTANT",
          content: data.reply!,
          sourceLabel:
            data.source === "DB" ? "База знаний сервиса" : "ИИ-консультант",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "ASSISTANT",
          content: "Сбой соединения. Попробуйте повторить вопрос через пару секунд.",
          sourceLabel: "Система",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const hasUserMessages = messages.some((m) => m.role === "USER");

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Чат с консультантом Бокс 14"
            data-testid="assistant-drawer"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[min(400px,calc(100vw-24px))] h-[min(560px,calc(100vh-100px))] bg-[#F8F8F6] border border-[#16181A]/[0.14] rounded-2xl shadow-[0_12px_32px_rgba(22,24,26,0.12)] flex flex-col overflow-hidden"
          >
            <header className="px-4 py-3.5 bg-[#EFEFED] border-b border-[#16181A]/[0.09] flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#1E6F4E] shrink-0"
                  />
                  <h2 className="text-[14px] font-semibold text-[#16181A] truncate">
                    Мастер-консультант Бокс 14
                  </h2>
                </div>
                <p className="mt-0.5 text-[12px] text-[#6F757D]">
                  База знаний цеха и расчёт в сумах
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Закрыть окно консультанта"
                className="w-8 h-8 rounded-lg text-[#4B5057] hover:text-[#16181A] hover:bg-[#E4E5E2] inline-flex items-center justify-center transition-colors duration-150"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => {
                const isUser = msg.role === "USER";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[14px] leading-[1.45] ${
                        isUser
                          ? "bg-[#16181A] text-[#F8F8F6] rounded-br-sm"
                          : "bg-[#EFEFED] text-[#16181A] border border-[#16181A]/[0.08] rounded-bl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                    {msg.sourceLabel && !isUser && (
                      <span className="mt-1 px-1 text-[11px] text-[#6F757D]">
                        {msg.sourceLabel}
                      </span>
                    )}
                  </motion.div>
                );
              })}

              {!hasUserMessages && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q, idx) => (
                    <motion.button
                      key={q}
                      type="button"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => void sendMessage(q)}
                      className="text-left px-3 py-1.5 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.09] text-[12px] text-[#16181A] hover:bg-[#E4E5E2] active:scale-[0.98] transition-[background-color,transform] duration-150"
                    >
                      {q}
                    </motion.button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#EFEFED] border border-[#16181A]/[0.08] w-fit">
                  {[0, 1, 2].map((idx) => (
                    <motion.span
                      key={idx}
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        delay: idx * 0.16,
                      }}
                      className="w-1.5 h-1.5 rounded-full bg-[#6F757D]"
                    />
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#F8F8F6] border-t border-[#16181A]/[0.09] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Спросите про цену или ремонт"
                aria-label="Вопрос консультанту"
                className="flex-1 h-10 px-3 rounded-lg bg-[#EFEFED] border border-[#16181A]/[0.1] text-[14px] text-[#16181A] placeholder:text-[#6F757D]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Отправить сообщение"
                className="w-10 h-10 rounded-lg bg-[#1B4DFF] text-white inline-flex items-center justify-center hover:bg-[#143CD4] disabled:opacity-50 active:scale-[0.98] transition-[background-color,transform,opacity] duration-150"
              >
                <ArrowUp size={18} strokeWidth={1.5} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        data-testid="assistant-toggle"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="h-12 px-4 rounded-xl bg-[#16181A] text-[#F8F8F6] border border-[#16181A] shadow-[0_8px_24px_rgba(22,24,26,0.16)] inline-flex items-center gap-2.5 text-[14px] font-medium hover:bg-[#232629] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-workshop"
      >
        <span className="relative flex items-center justify-center w-2 h-2 shrink-0">
          {!open && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 2.2], opacity: [0.45, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute inset-0 rounded-full bg-[#1E6F4E]"
            />
          )}
          <span
            aria-hidden="true"
            className="relative w-1.5 h-1.5 rounded-full bg-[#1E6F4E]"
          />
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close-icon" : "open-icon"}
            initial={{ opacity: 0, rotate: -20, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 20, scale: 0.9 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            {open ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <MessageSquare size={18} strokeWidth={1.5} />
            )}
          </motion.span>
        </AnimatePresence>
        <span>{open ? "Свернуть чат" : "Консультант цеха"}</span>
      </button>
    </div>
  );
}

# SPEC — Техническая спецификация «Бокс 14»

## 1. Стек технологий
- **Фреймворк:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`)
- **Стилизация:** Tailwind CSS v4 (`@tailwindcss/postcss`) + CSS custom properties
- **Анимации:** `gsap` (GSAP 3 + `ScrollTrigger`) и `motion` (`motion/react`)
- **Иконки:** `lucide-react` (`16px` / `18px`, `strokeWidth={1.5}`)
- **База данных:** Neon PostgreSQL + Prisma ORM 6 (`neonctl` CLI для управления проектом/ветками/подключением)
- **ИИ-ассистент:** `@google/genai` (модель `gemini-3.1-flash-lite`) + резервный/альтернативный провайдер Groq (`llama-3.3-70b-versatile` по REST API)
- **Безопасность и валидация:** `jose` (HS256 JWT), `bcryptjs`, `zod`, Telegram `initData` HMAC-SHA256
- **Тестирование:** `@playwright/test` (Chromium E2E), `eslint`, `tsc --noEmit`

---

## 2. Дизайн-система («Бетон и кобальт цеха»)

Направление разработано по правилам `frontend-design` (двухпроходный отказ от шаблонных клише) и 5-строчному `Direction` из `unslop`:
- **Product:** Сервис записи, расчёта сметы в сумах и круглосуточной консультации по ремонту авто в Ташкенте.
- **Character:** Точный, спокойный, индустриальный.
- **World:** Чистый бетонный диагностический цех при дневном свете с калиброванным инструментом и техническими таблицами.
- **Moments:** Фотография кроссовера на подъёмнике в светлом цехе (Hero), интерактивная смета ТО в сумах, живая карта постов и окно консультанта.
- **Signature:** Нумерованная строка статуса 4 постов цеха (`Пост 01`–`Пост 04`) с 6px точкой состояния и моноширинными показателями.

### 2.1. Цветовые токены
| Роль | Значение | Назначение |
| --- | --- | --- |
| Фон страницы (бетон) | `#EFEFED` | Основной холст сайта |
| Поверхность карточки | `#F8F8F6` | Поднятые панели, модалки, калькулятор, окно чата |
| Вторичная поверхность | `#E4E5E2` | Поля ввода, активные вкладки, строки таблицы |
| Основной текст | `#16181A` | Заголовки, цены, активные пункты |
| Вторичный текст | `#4B5057` | Описания услуг, пояснения |
| Приглушённый текст | `#6F757D` | Метаданные, регламент времени, подписи |
| Акцент (кобальт) | `#1B4DFF` | Главное действие, активный выбор, ключевой итог |
| Акцент hover | `#143CD4` | Состояние наведения |
| Семантический успех | `#1E6F4E` | Статус «Свободен», подтверждено, ответ из БД |
| Семантическое предупреждение | `#A8541A` | Пост занят / в работе |
| Семантическая ошибка | `#B4232A` | Ошибка валидации или удаления |
| Hairline-граница | `rgba(22, 24, 26, 0.09)` | Чёткие 1px разделители без цветного свечения |

### 2.2. Типографика
- **Основной шрифт:** `Golos Text` (Google Fonts, кириллица + латиница, веса `400`, `500`, `600`).
- **Моноширинный партнёр:** `JetBrains Mono` (веса `400`, `500`) — используется **только** для числовых табличных данных (`tabular-nums`: цены в сумах, длительность, номера постов, телефоны `+998`).
- **Ограничения `unslop`:** без весов `700–900`, без ALL-CAPS меток с широким трекингом, без курсива для выделения, без восклицательных знаков в заголовках и кнопках, без точек в конце заголовков/кнопок/подписей.

### 2.3. Сетка, радиусы и движение
- Сетка отступов: строго кратна `4px` (`4, 8, 12, 16, 20, 24, 32, 48, 64, 96`).
- Вложенные радиусы: панель `16px`, карточка `12px`, контролы/кнопки/инпуты `8px`, тег/keycap `6px`.
- Кривая движения: `cubic-bezier(0.22, 1, 0.36, 1)` (в GSAP — `power3.out`).
- Запрещено: `animate-pulse` на декоративных элементах, `hover:scale` на карточках, `transition-all`, анимация layout-свойств (`width`, `height`, `top`, `left`).

---

## 3. Локальные стандарты Узбекистана (`src/lib/format.ts`)
- **Цены:** целое число в сумах (`Int`), форматирование `180 000 сум`, `1 450 000 сум`.
- **Телефоны:** ввод с маской `+998 (XX) XXX-XX-XX`, нормализация к `+998XXXXXXXXX` (ровно 12 цифр, префикс `998`), проверка регулярным выражением `^\+998\d{9}$`.

---

## 4. Архитектура базы данных (Neon PostgreSQL + Prisma 6)

Таблицы схемы `prisma/schema.prisma`:
1. `AdminUser` — учётная запись администратора (`id`, `email`, `passwordHash`, `name`, `createdAt`).
2. `SiteSetting` — JSON-настройки витрины и контента (`id`, `key`, `valueJson`, `updatedAt`). Ключи: `hero`, `contacts`, `bays`, `guarantees`, `promos`, `aiConfig`.
3. `ServiceCategory` — категории услуг (`id`, `slug`, `name`, `sortOrder`).
4. `ServiceItem` — услуги автосервиса (`id`, `categoryId`, `slug`, `name`, `description`, `priceUzs`, `durationMin`, `warrantyText`, `isPopular`, `isActive`, `sortOrder`).
5. `QaEntry` — база знаний ассистента (`id`, `question`, `normalizedQuestion`, `keywords`, `answer`, `source` [`ADMIN` | `AI_GENERATED`], `hitCount`, `isActive`, `createdAt`, `updatedAt`).
6. `ChatSession` — сессия диалога (`id`, `visitorToken`, `channel` [`WEB` | `TELEGRAM`], `telegramUserId`, `createdAt`, `updatedAt`).
7. `ChatMessage` — сообщения пользователей и ассистента (`id`, `sessionId`, `role` [`USER` | `ASSISTANT`], `content`, `source` [`DB` | `GEMINI` | `GROQ` | `ADMIN_EDITED`], `matchedQaId`, `isEdited`, `createdAt`, `updatedAt`).
8. `FeedbackRequest` — заявки обратной связи и записи в цех (`id`, `name`, `phone`, `carModel`, `carClass`, `serviceSummary`, `estimatedTotalUzs`, `comment`, `source` [`WEB` | `TELEGRAM_MINI_APP`], `telegramUserId`, `telegramUsername`, `status` [`NEW` | `IN_PROGRESS` | `CONFIRMED` | `CLOSED`], `telegramDelivered`, `createdAt`, `updatedAt`).

---

## 5. Контракты API

### 5.1. Публичные и клиентские маршруты
- `GET /api/health` — статус приложения и соединения с Neon.
- `GET /api/content` — актуальный контент витрины + активные категории и услуги.
- `POST /api/assistant/chat` — `{ sessionId?, visitorToken, message, channel? }` →
  1. Сохраняет сообщение пользователя в `ChatMessage`.
  2. Ищет совпадение в `QaEntry` (`isActive = true`) через нормализацию, лемматизацию/подстроки и пересечение ключевых токенов.
  3. Если найдено (score ≥ порога): инкрементирует `hitCount`, сохраняет ответ `ASSISTANT` (`source: "DB"`, `matchedQaId`) и возвращает `{ reply, source: "DB", qaEntryId, messageId, sessionId }`.
  4. Если не найдено: вызывает выбранного ИИ-агента (`gemini-3.1-flash-lite` или `groq`) с прайсом из БД, сохраняет пару в `QaEntry` (`source: "AI_GENERATED"`), сохраняет `ChatMessage` (`source: "GEMINI"` или `"GROQ"`) и возвращает `{ reply, source, qaEntryId, messageId, sessionId }`.
- `GET /api/assistant/history?sessionId=...` — история переписки текущей сессии (с учётом правок/удалений из админки).
- `POST /api/feedback` — валидация телефона `+998`, сохранение в `FeedbackRequest`, отправка уведомления в Telegram-бота (`TELEGRAM_BOT_TOKEN` → `TELEGRAM_ADMIN_CHAT_ID`), возврат `{ id, telegramDelivered }`.

### 5.2. Админ-панель (`/api/admin/*`, защита JWT cookie `boks14_admin`)
- `POST /api/admin/auth/login`, `POST /api/admin/auth/logout`, `GET /api/admin/auth/me`
- `GET / PUT /api/admin/settings` — редактирование контента сайта (Hero, контакты `+998`, посты, гарантии, акции, настройки провайдера ИИ)
- `GET / POST /api/admin/services`, `PATCH / DELETE /api/admin/services/[id]` — управление услугами и ценами в сумах
- `GET / POST /api/admin/qa`, `PATCH / DELETE /api/admin/qa/[id]` — база знаний Q&A
- `GET /api/admin/messages`, `PATCH / DELETE /api/admin/messages/[id]` — просмотр, редактирование текста и удаление сообщений пользователей
- `GET /api/admin/feedback`, `PATCH / DELETE /api/admin/feedback/[id]` — управление заявками

### 5.3. Telegram Mini App (`/tg` и `/api/telegram/*`)
- `POST /api/telegram/auth` — криптографическая проверка `initData` (HMAC-SHA256 на ключе `"WebAppData"` + `TELEGRAM_BOT_TOKEN`).
- `POST /api/telegram/webhook` — обработчик входящих апдейтов от одного и того же Telegram-бота: команда `/start` отправляет приветствие и inline-кнопку `web_app` на `${NEXT_PUBLIC_APP_URL}/tg`; обратная связь с сайта и Mini App отправляется этим же ботом в `TELEGRAM_ADMIN_CHAT_ID` (и опционально пользователю при наличии `telegramUserId`).

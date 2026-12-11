# TASKS — План разработки «Бокс 14»

> **Порядок работы:** сначала полностью реализуется и проверяется **визуальная часть** (Этап 2), затем последовательно база данных Neon через Neon CLI, серверный ИИ-ассистент, админ-панель, Telegram Mini App и сквозное E2E-тестирование.
> **Правила процесса:** после каждого крупного этапа выполняются коммит и push в GitHub; при приближении контекста к 200k токенов ключевое состояние фиксируется в `PROJECT_STATE.md` и выполняется `/compact`.

---

## Этап 1. Инициализация проекта, локальные скиллы, документация и проверка GitHub
- [x] 1.1. Создать отдельную директорию `d:\с\boks-14` и инициализировать Git-репозиторий (`main`).
- [x] 1.2. Подключить локально скиллы `unslop` и `frontend-design` в `.agents/skills/unslop` и `.agents/skills/frontend-design`.
- [x] 1.3. Написать документы `PRD.md`, `SPEC.md`, `TASKS.md` (визуальная часть первой) и `PROJECT_STATE.md`.
- [x] 1.4. Настроить `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `.env.example` и установить зависимости (`gsap`, `motion`, `lucide-react`, `@google/genai`, `prisma`, `neonctl`, `@playwright/test` и др.).
- [x] 1.5. Проверить статус GitHub CLI / remotes после Этапа 1, создать отдельный репозиторий `boks-14`, зафиксировать коммит и загрузить на GitHub.

## Этап 2. Визуальная часть (первой): дизайн-система, студийные фото, GSAP + Motion и UI ассистента
- [x] 2.1. Сгенерировать 3 реалистичные дневные фотографии цеха (`public/images/hero-bay.png`, `diagnostics-bay.png`, `chassis-service.png`) в единой светло-бетонной палитре.
- [x] 2.2. Настроить дизайн-систему в `src/app/layout.tsx` (`Golos Text` + `JetBrains Mono`) и `src/app/globals.css` (палитра «Бетон и кобальт цеха», `tabular-nums`, `prefers-reduced-motion`, токены `unslop`).
- [x] 2.3. Реализовать утилиты форматирования цен в Узбекских сумах (`сум`) и узбекских номеров `+998 (XX) XXX-XX-XX` в `src/lib/format.ts`, типы в `src/types/domain.ts` и стартовые данные в `src/lib/default-content.ts`.
- [x] 2.4. Сверстать и анимировать компоненты витрины с GSAP + Motion: `Header.tsx`, `HeroSection.tsx` (входная хореография + живая полоса 4 постов), `ServicesCatalog.tsx` (каталог + калькулятор в сумах с твином суммы и `layoutId`), `ProcessTimeline.tsx` (GSAP `ScrollTrigger`), `WorkshopSection.tsx` (гарантии, фото, акции), `BookingFeedbackForm.tsx` (маска `+998`), `Footer.tsx`.
- [x] 2.5. Сверстать зафиксированный снизу справа виджет ИИ-ассистента `AiAssistantWidget.tsx` (открытие/закрытие на `Motion`, быстрые подсказки, индикатор источника ответа, временный локальный предпросмотр до подключения Neon).
- [x] 2.6. Провести аудит всех экранов по чеклисту `unslop`, пройти `lint`, `typecheck`, `build`, зафиксировать коммит Этапа 2 и загрузить в GitHub.

## Этап 3. База данных Neon PostgreSQL (через Neon CLI), Prisma и живой контент
- [ ] 3.1. Через Neon CLI (`npx.cmd neonctl`) создать/подключить проект Neon PostgreSQL, получить `DATABASE_URL` и `DIRECT_URL` в `.env`.
- [ ] 3.2. Описать полную схему `prisma/schema.prisma` (`AdminUser`, `SiteSetting`, `ServiceCategory`, `ServiceItem`, `QaEntry`, `ChatSession`, `ChatMessage`, `FeedbackRequest`).
- [ ] 3.3. Выполнить `prisma db push` (или миграцию) в Neon, написать и прогнать идемпотентный `prisma/seed.ts` с услугами в сумах, контактами `+998`, базой Q&A и админом.
- [ ] 3.4. Реализовать серверный слой чтения контента из Neon (`src/lib/site-data.ts`) и подключить `src/app/page.tsx` + `GET /api/content` + `GET /api/health`.
- [ ] 3.5. Проверить сборку и состояние Neon через CLI, сделать коммит и push Этапа 3.

## Этап 4. Серверный ИИ-ассистент (Gemini 3.1 Flash-Lite / Groq) и API обратной связи
- [ ] 4.1. Реализовать серверный провайдер ИИ `src/lib/ai-agent.ts` с поддержкой `gemini-3.1-flash-lite` (`@google/genai`) и `groq` (`GROQ_API_KEY`), используя живой прайс в сумах и контакты из Neon.
- [ ] 4.2. Реализовать алгоритм DB-first поиска в `QaEntry` и автоматической записи новых пар (вопрос + ответ) в Neon при обращении к агенту (`src/lib/qa-matcher.ts`, `POST /api/assistant/chat`, `GET /api/assistant/history`).
- [ ] 4.3. Подключить `AiAssistantWidget.tsx` к живому API с сохранением `sessionId` и `visitorToken` в `localStorage`.
- [ ] 4.4. Реализовать `POST /api/feedback` (сохранение в Neon + уведомление) и подключить `BookingFeedbackForm.tsx`.
- [ ] 4.5. Проверить live-запрос к БД и ИИ, пройти `lint`/`typecheck`/`build`, сделать коммит и push Этапа 4.

## Этап 5. Админ-панель (`/admin`): CMS, база Q&A, редактирование и удаление сообщений
- [ ] 5.1. Реализовать JWT-авторизацию администратора (`src/lib/auth.ts`, `/api/admin/auth/*`, `/admin/login`).
- [ ] 5.2. Реализовать защищённые API для настроек сайта, CRUD услуг в сумах, CRUD базы знаний `QaEntry`, редактирования и удаления `ChatMessage`, и управления заявками `FeedbackRequest`.
- [ ] 5.3. Построить интерфейс `/admin` в едином сдержанном стиле `unslop` с вкладками: «Заявки», «Сообщения чата» (просмотр, инлайн-редактирование и удаление каждого сообщения), «База Q&A», «Услуги и цены (сум)», «Контент сайта и ИИ».
- [ ] 5.4. Проверить полный цикл правок в админке и отражения на витрине, пройти `lint`/`typecheck`/`build`, сделать коммит и push Этапа 5.

## Этап 6. Telegram Mini App (`/tg`) и единый Telegram-бот
- [ ] 6.1. Реализовать `src/lib/telegram.ts`: верификацию Telegram WebApp `initData` и отправку уведомлений о заявках обратной связи через Bot API.
- [ ] 6.2. Подключить отправку заявок с сайта `/` и из Mini App `/tg` в единого Telegram-бота (`TELEGRAM_BOT_TOKEN` → `TELEGRAM_ADMIN_CHAT_ID`) в `POST /api/feedback`.
- [ ] 6.3. Реализовать маршрут `POST /api/telegram/webhook` (ответ на `/start` с кнопкой открытия Mini App `/tg`) и скрипт настройки `scripts/setup-telegram.mjs`.
- [ ] 6.4. Сверстать мобильный интерфейс Telegram Mini App `/tg` (подключение `telegram-web-app.js`, прайс в сумах, быстрая запись в сервис, чат-консультант).
- [ ] 6.5. Проверить сборку и Telegram-интеграцию, сделать коммит и push Этапа 6.

## Этап 7. Линтеры, сборка, Playwright E2E-тестирование и финальный релиз
- [ ] 7.1. Настроить `playwright.config.ts` и написать сквозные E2E-тесты `e2e/boks14.spec.ts` (витрина, анимации, калькулятор в сумах, маска `+998`, ИИ-ассистент DB-first + автозапись в БД, отправка обратной связи, админ-панель: редактирование контента, редактирование и удаление сообщений пользователя, Telegram Mini App `/tg` и проверка валидации `initData`/webhook).
- [ ] 7.2. Пройти `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` и 100% прохождение `npm.cmd run test:e2e`.
- [ ] 7.3. Обновить `TASKS.md` и `PROJECT_STATE.md`, выполнить финальный коммит и push в GitHub.

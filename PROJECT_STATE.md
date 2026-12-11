# PROJECT_STATE — Чекпоинт состояния проекта «Бокс 14»

Последнее обновление: доработка анимаций Этапа 2 (GSAP ScrollTrigger + Motion).

## 1. Окружение и репозитории
- **Путь проекта:** `d:\с\boks-14`
- **Ветка Git:** `main`
- **Локальные скиллы:** `.agents/skills/unslop`, `.agents/skills/frontend-design`
- **Проверка GitHub после Этапа 1:**
  - Авторизованный аккаунт `gh auth status`: `samirabdurahimov96-debug` (scopes: `gist`, `read:org`, `repo`).
  - Отдельный репозиторий проекта: `https://github.com/samirabdurahimov96-debug/boks-14` (`origin -> https://github.com/samirabdurahimov96-debug/boks-14.git`).
- **Neon PostgreSQL (через `neonctl`):** ожидает подтверждения пользователя на Этап 3 (требуется авторизация Neon CLI).
- **Telegram Bot / Mini App:** планируется на Этапе 6.

## 2. Текущий статус этапов
- Этап 1: завершён (`bf71526`, push в `origin/main`).
- Этап 2: завершён (`16acaef` + апгрейд анимаций GSAP ScrollTrigger + Motion, `lint`/`typecheck`/`build` + живой браузер на `http://localhost:3014` пройдены без ошибок).
- Этапы 3–7: ожидают подтверждения пользователя перед началом каждого этапа.

## 3. Ключевые решения и стандарты
- Дизайн-система: «Бетон и кобальт цеха» (`#EFEFED` / `#F8F8F6` / `#E4E5E2` / `#16181A` / `#1B4DFF`), `Golos Text` + `JetBrains Mono` (`tabular-nums`).
- Анимации:
  - `Header.tsx`: `useScroll` + `useSpring` кобальтовая шкала прогресса прокрутки + анимация смены иконки мобильного меню.
  - `HeroSection.tsx`: masked reveal заголовка, GSAP timeline для текста/постов, `ScrollTrigger` scroll-scrub фото цеха, живой импульс свободных постов.
  - `ServicesCatalog.tsx`: `layoutId` на классе авто и категориях, stagger списка, анимация смены цен при смене класса, `AnimatePresence mode="popLayout"` в калькуляторе, твин суммы в сумах.
  - `ProcessTimeline.tsx`: `ScrollTrigger` scrub-прогресс линии `01`–`04` и каскад карточек.
  - `WorkshopSection.tsx`: `ScrollTrigger` `clip-path` + `scale` раскрытие фото цеха, каскад гарантий и пакетов.
  - `BookingFeedbackForm.tsx`: `whileInView` вход, подсветка поля сметы при переносе из калькулятора (`transferPulseKey`), `AnimatePresence` для ошибок и статуса.
  - `AiAssistantWidget.tsx` & `Footer.tsx`: плавный вход сообщений/подсказок, живая точка статуса на кнопке, `pb-24 lg:pb-20` отступ футера от кнопки.
- Валюта: строго Узбекский сум (`сум`), формат `180 000 сум`.
- Телефоны: строго формат Узбекистана `+998 (XX) XXX-XX-XX` (нормализация `+998XXXXXXXXX`).
- Памятка по лимиту токенов: при приближении к 200k токенов обновить этот файл и выполнить `/compact`.

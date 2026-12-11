# PROJECT_STATE — Чекпоинт состояния проекта «Бокс 14»

Последнее обновление: завершён Этап 2 (визуальная часть, фото цеха, GSAP + Motion, калькулятор в сумах, UI ассистента).

## 1. Окружение и репозитории
- **Путь проекта:** `d:\с\boks-14`
- **Ветка Git:** `main`
- **Локальные скиллы:** `.agents/skills/unslop`, `.agents/skills/frontend-design`
- **Проверка GitHub после Этапа 1:**
  - Авторизованный аккаунт `gh auth status`: `samirabdurahimov96-debug` (scopes: `gist`, `read:org`, `repo`).
  - До создания репозитория `git remote -v` у `d:\с\boks-14` был пуст (никакой связи со старым проектом `food-1`).
  - Создан и подключён новый репозиторий: `https://github.com/samirabdurahimov96-debug/boks-14` (`origin -> https://github.com/samirabdurahimov96-debug/boks-14.git`).
- **Neon PostgreSQL (через `neonctl`):** планируется на Этапе 3 (требуется проверка авторизации `neonctl` или API-ключа).
- **Telegram Bot / Mini App:** планируется на Этапе 6 (потребуются `TELEGRAM_BOT_TOKEN`, `TELEGRAM_ADMIN_CHAT_ID` и выбор ИИ-ключа Gemini/Groq).

## 2. Текущий статус этапов
- Этап 1: завершён (`bf71526`, push в `origin/main`).
- Этап 2: завершён (`lint`, `typecheck`, `build` пройдены без ошибок, коммит и push в `origin/main`).
- Этапы 3–7: ожидают планирования/реализации после проверки Этапов 1–2.

## 3. Ключевые решения и стандарты
- Дизайн-система: «Бетон и кобальт цеха» (`#EFEFED` / `#F8F8F6` / `#E4E5E2` / `#16181A` / `#1B4DFF`), `Golos Text` + `JetBrains Mono` (`tabular-nums`).
- Сгенерированные ассеты: `public/images/hero-bay.png`, `public/images/diagnostics-bay.png`, `public/images/chassis-service.png`.
- Валюта: строго Узбекский сум (`сум`), формат `180 000 сум`.
- Телефоны: строго формат Узбекистана `+998 (XX) XXX-XX-XX` (нормализация `+998XXXXXXXXX`).
- ИИ-ассистент: фиксированный виджет снизу справа `AiAssistantWidget.tsx`, сейчас в предпросмотре, на Этапе 4 подключается к Neon `QaEntry` + Gemini 3.1 Flash-Lite / Groq.
- Памятка по лимиту токенов: при приближении к 200k токенов обновить этот файл со всеми актуальными ID, URL, статусами миграций и выполнить `/compact`.

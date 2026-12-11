# PROJECT_STATE — Чекпоинт состояния проекта «Бокс 14»

Последнее обновление: перевод витрины и медиа на профиль BMW и Mercedes-Benz.

## 1. Окружение и репозитории
- **Путь проекта:** `d:\с\boks-14`
- **Ветка Git:** `main`
- **Локальные скиллы:** `.agents/skills/unslop`, `.agents/skills/frontend-design`, `.agents/skills/ffmpeg-skill`, `.agents/skills/21st`, `.agents/skills/21st-registry`
- **GitHub:** `https://github.com/samirabdurahimov96-debug/boks-14` (`origin -> main`).
- **Neon PostgreSQL (через `neonctl`):** ожидает подтверждения пользователя на Этап 3.

## 2. Текущий статус этапов
- Этап 1: завершён (`bf71526`).
- Этап 2 (визуальная часть): завершён, сфокусирован под BMW и Mercedes-Benz:
  - Hero-видео (`public/videos/hero-workshop.mp4`, 19.92 с, `1280×720`, `25 fps`, H.264 High, `0` аудиопотоков, `4.77 MiB`): нарезка BMW + Mercedes-Benz Service через `yt-dlp` и `ffmpeg-skill` (`cut.py`, `join.py`, `audio.py --mute`, `export.py --max-mb 4.9`).
  - 6 реальных фото в `public/images/cars/`: `bmw-5.jpg`, `bmw-x5.jpg`, `bmw-ix.jpg`, `mb-e-class.jpg`, `mb-gle.jpg`, `mb-eqe.jpg`.
  - Обновлены `default-content.ts` (цены в сумах, BMW ISTA / Mercedes-Benz XENTRY в Q&A), `WorkshopMarquee.tsx`, `BookingFeedbackForm.tsx`, `AiAssistantWidget.tsx`.
- Этапы 3–7: ожидают подтверждения пользователя перед началом каждого этапа.

## 3. Памятка по лимиту токенов
При приближении к 200k токенов обновить этот файл и выполнить `/compact`.

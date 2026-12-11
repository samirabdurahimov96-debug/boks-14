# PROJECT_STATE — Чекпоинт состояния проекта «Бокс 14»

Последнее обновление: интеграция оптимизированного Hero-видео и подготовка `21st.dev`.

## 1. Окружение и репозитории
- **Путь проекта:** `d:\с\boks-14`
- **Ветка Git:** `main`
- **Локальные скиллы:** `.agents/skills/unslop`, `.agents/skills/frontend-design`, `.agents/skills/ffmpeg-skill`, `.agents/skills/21st`, `.agents/skills/21st-registry`
- **Установленные инструменты:** `yt-dlp` (`python -m yt_dlp` `2026.12.06`), `ffmpeg` / `ffprobe` `n8.1.4` (`%LOCALAPPDATA%\Programs\ffmpeg\bin`), `clsx`, `tailwind-merge`, `components.json` (`shadcn`).
- **GitHub:** `https://github.com/samirabdurahimov96-debug/boks-14` (`origin -> main`).
- **Neon PostgreSQL (через `neonctl`):** ожидает подтверждения пользователя на Этап 3.
- **21st.dev:** требует вход (`npx.cmd -y @21st-dev/cli login` или `TWENTYFIRST_TOKEN`) для скачивания компонентов в `src/components/ui/`.

## 2. Текущий статус этапов
- Этап 1: завершён (`bf71526`).
- Этап 2 (визуальная часть): завершён (`16acaef` + `9e97410` GSAP/Motion + Hero-видео `public/videos/hero-workshop.mp4` через `yt-dlp` и `ffmpeg-skill`: `1280x720`, `25 fps`, H.264, `0` аудиопотоков, `4.71 MiB`).
- Ожидается вход в `21st.dev` для интеграции компонентов в оставшиеся секции, затем переход к Этапу 3 (по подтверждению).

## 3. Памятка по лимиту токенов
При приближении к 200k токенов обновить этот файл со всеми актуальными статусами и выполнить `/compact`.

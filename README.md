# ★ МАКСИМ СИВОЛАП С СОРТИРОВКИ ★ (막심 시볼랍 ★ 소르티롭카)

Готовый проект под **GitHub + Render (Docker / Python FastAPI)** в стиле Windows XP + Cyworld 2004.

## 📁 Структура репозитория

```text
├── app/
│   ├── __init__.py
│   ├── db.py           # SQLite база (cache.db): счётчик посещений, лайки, загруженные фото и трек
│   └── main.py         # FastAPI сервер: отдаёт index.html, /static и API загрузки файлов
├── static/
│   ├── assets/
│   │   ├── photo1.jpg      # Фото Максима #1
│   │   ├── photo2.jpg      # Фото Максима #2
│   │   ├── photo3.jpg      # Фото Максима #3
│   │   └── dinastiya.mp3   # VILLIAN, madk1d - ДИНАСТИЯ
│   ├── uploads/            # Папка для фото и MP3, прикреплённых прямо через сайт
│   ├── config.js           # Конфиг фоток, трека и списка Telegram-фанаток
│   ├── script.js           # Фронтенд + синхронизация с FastAPI / cache.db
│   └── style.css           # Стили Windows XP + K-pop 2000-х
├── Dockerfile              # Docker-образ для Render / любого хостинга
├── README.md
├── cache.db                # Готовая база SQLite
├── index.html              # Главная страница
├── render.yaml             # Автодеплой на Render (Blueprint)
└── requirements.txt        # Зависимости Python (FastAPI + Uvicorn)
```

## 🚀 Деплой на GitHub и Render

1. Распакуй архив `maxim-sivolap-github-v2.zip`.
2. Создай новый **Public** репозиторий на GitHub и залей туда все файлы и папки (`Add file -> Upload files`).
3. Зайди на [Render.com](https://render.com) → **New + → Blueprint** (или **Web Service**), выбери свой репозиторий.
4. Render сам прочитает `render.yaml` и `Dockerfile`, соберёт проект и выдаст готовую ссылку!

## 🖥️ Локальный запуск (для проверки)

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Открыть в браузере: `http://127.0.0.1:8000`

## 🖼️ Как прикрепить или поменять фотки и трек

- **Навсегда через GitHub:** замени файлы в `static/assets/` (`photo1.jpg`, `photo2.jpg`, `photo3.jpg`, `dinastiya.mp3`) или добавь новые и пропиши пути в `static/config.js`.
- **Прямо на открытом сайте:** используй кнопки **`📁 + Прикрепить ещё фото`** (в галерее сердечек) и **`📂 Прикрепить свой MP3 трек`** (в плеере Winamp XP) — они отправляют файлы в `app/main.py` и сохраняют ссылки в `cache.db`.

import os
import re
import uuid
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.db import (
    add_custom_photo,
    get_state,
    increment_stat,
    init_db,
    set_custom_track,
)

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"
UPLOADS_DIR = STATIC_DIR / "uploads"
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_IMAGE_EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
ALLOWED_AUDIO_EXT = {".mp3", ".wav", ".ogg", ".m4a", ".flac"}

app = FastAPI(title="Maxim Sivolap 2004 XP Fansite")

# Инициализируем SQLite cache.db при старте
init_db()

# Раздаём статику (/static/style.css, /static/script.js, /static/assets/*, /static/uploads/*)
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


def _safe_filename(original: str, allowed_exts: set[str], default_ext: str) -> str:
    ext = Path(original or "").suffix.lower()
    if ext not in allowed_exts:
        ext = default_ext
    stem = re.sub(r"[^a-zA-Z0-9_-]+", "_", Path(original or "file").stem)[:32] or "file"
    return f"{stem}_{uuid.uuid4().hex[:8]}{ext}"


@app.get("/")
async def serve_index():
    return FileResponse(BASE_DIR / "index.html")


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/api/state")
async def api_state():
    return get_state()


@app.post("/api/hit")
async def api_hit():
    return {"hits": increment_stat("hits")}


@app.post("/api/kiss")
async def api_kiss():
    return {"kisses": increment_stat("kisses")}


@app.post("/api/upload/photo")
async def api_upload_photo(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Нужен файл изображения (jpg/png/webp/gif)")
    filename = _safe_filename(file.filename, ALLOWED_IMAGE_EXT, ".jpg")
    dest = UPLOADS_DIR / filename
    data = await file.read()
    if len(data) > 15 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Фото слишком большое (макс. 15 МБ)")
    dest.write_bytes(data)

    url = f"/static/uploads/{filename}"
    record = add_custom_photo(
        url=url,
        badge="UPLOADED!! ★ HOT",
        title="Новое легендарное фото Максима ♡",
        desc="Загружено прямо на фан-сайт — аура Максима Сиволапа с сортировки зашкаливает!! 🔥💖",
    )
    return record


@app.post("/api/upload/track")
async def api_upload_track(file: UploadFile = File(...)):
    if not file.content_type or not (
        file.content_type.startswith("audio/") or (file.filename or "").lower().endswith(".mp3")
    ):
        raise HTTPException(status_code=400, detail="Нужен аудиофайл (mp3/wav/ogg/m4a)")
    filename = _safe_filename(file.filename, ALLOWED_AUDIO_EXT, ".mp3")
    dest = UPLOADS_DIR / filename
    data = await file.read()
    if len(data) > 25 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Трек слишком большой (макс. 25 МБ)")
    dest.write_bytes(data)

    url = f"/static/uploads/{filename}"
    title = Path(file.filename or filename).name
    return set_custom_track(url=url, title=title)

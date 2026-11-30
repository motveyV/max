import os
import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / "cache.db"


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    return conn


def init_db() -> None:
    conn = get_connection()
    try:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS stats (
                key TEXT PRIMARY KEY,
                value INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS custom_photos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                url TEXT NOT NULL,
                badge TEXT NOT NULL,
                title TEXT NOT NULL,
                desc TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            );

            INSERT OR IGNORE INTO stats (key, value) VALUES ('hits', 1337);
            INSERT OR IGNORE INTO stats (key, value) VALUES ('kisses', 0);
            """
        )
        conn.commit()
    finally:
        conn.close()


def increment_stat(key: str) -> int:
    conn = get_connection()
    try:
        conn.execute(
            "INSERT INTO stats (key, value) VALUES (?, 1) "
            "ON CONFLICT(key) DO UPDATE SET value = value + 1",
            (key,),
        )
        conn.commit()
        row = conn.execute("SELECT value FROM stats WHERE key = ?", (key,)).fetchone()
        return int(row["value"]) if row else 0
    finally:
        conn.close()


def get_state() -> dict:
    conn = get_connection()
    try:
        stats_rows = conn.execute("SELECT key, value FROM stats").fetchall()
        stats = {r["key"]: int(r["value"]) for r in stats_rows}

        photo_rows = conn.execute(
            "SELECT id, url, badge, title, desc FROM custom_photos ORDER BY id ASC"
        ).fetchall()
        photos = [dict(r) for r in photo_rows]

        track_url_row = conn.execute(
            "SELECT value FROM settings WHERE key = 'custom_track_url'"
        ).fetchone()
        track_title_row = conn.execute(
            "SELECT value FROM settings WHERE key = 'custom_track_title'"
        ).fetchone()

        custom_track = None
        if track_url_row:
            custom_track = {
                "url": track_url_row["value"],
                "title": track_title_row["value"] if track_title_row else "CUSTOM TRACK",
            }

        return {
            "hits": stats.get("hits", 1337),
            "kisses": stats.get("kisses", 0),
            "custom_photos": photos,
            "custom_track": custom_track,
        }
    finally:
        conn.close()


def add_custom_photo(url: str, badge: str, title: str, desc: str) -> dict:
    conn = get_connection()
    try:
        cur = conn.execute(
            "INSERT INTO custom_photos (url, badge, title, desc) VALUES (?, ?, ?, ?)",
            (url, badge, title, desc),
        )
        conn.commit()
        return {
            "id": cur.lastrowid,
            "url": url,
            "badge": badge,
            "title": title,
            "desc": desc,
        }
    finally:
        conn.close()


def set_custom_track(url: str, title: str) -> dict:
    conn = get_connection()
    try:
        conn.execute(
            "INSERT INTO settings (key, value) VALUES ('custom_track_url', ?) "
            "ON CONFLICT(key) DO UPDATE SET value = excluded.value",
            (url,),
        )
        conn.execute(
            "INSERT INTO settings (key, value) VALUES ('custom_track_title', ?) "
            "ON CONFLICT(key) DO UPDATE SET value = excluded.value",
            (title,),
        )
        conn.commit()
        return {"url": url, "title": title}
    finally:
        conn.close()

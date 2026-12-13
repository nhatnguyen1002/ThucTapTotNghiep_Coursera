from __future__ import annotations

import hashlib
import hmac
import http.cookies
import json
import os
import re
import secrets
import socket
import sqlite3
import time
import unicodedata
from collections import defaultdict, deque
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Iterator
from urllib.parse import parse_qs, unquote, urlsplit


ROOT = Path(__file__).resolve().parent
DATABASE = Path(os.environ.get("AUTH_DB_PATH", ROOT / "data" / "accounts.sqlite3"))
HOST = os.environ.get("HOST", "0.0.0.0" if os.environ.get("RAILWAY_PUBLIC_DOMAIN") else "127.0.0.1")
PORT = int(os.environ.get("PORT", "5500"))
SESSION_SECONDS = 7 * 24 * 60 * 60
MAX_REQUEST_BYTES = 16 * 1024
EMAIL_PATTERN = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,185}\.[^@\s]{2,}$")
ALLOWED_CORS_ORIGINS = {
    origin.strip().rstrip("/")
    for origin in os.environ.get("CORS_ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
}
COOKIE_SAMESITE = os.environ.get("COOKIE_SAMESITE", "Lax")
COOKIE_SECURE = os.environ.get("COOKIE_SECURE", "").lower() in {"1", "true", "yes"}
LOGIN_ATTEMPTS = defaultdict(deque)
COURSE_CATALOG = (
    {
        "id": "google-data-analytics",
        "title": "Phân tích dữ liệu của Google",
        "official_title": "Google Data Analytics Professional Certificate",
        "provider": "Google",
        "mark": "G",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.8",
        "theme": "data",
        "summary": "Xây dựng kỹ năng phân tích dữ liệu từ nền tảng, thực hành với bảng tính, SQL, Tableau và Python qua các dự án thực tế.",
    },
    {
        "id": "google-ai",
        "title": "AI của Google",
        "official_title": "Google AI Professional Certificate",
        "provider": "Google",
        "mark": "G",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.7",
        "theme": "google-ai",
        "summary": "Phát triển năng lực ứng dụng AI vào công việc với các hoạt động thực hành về nghiên cứu, giao tiếp, phân tích dữ liệu và xây dựng ứng dụng.",
    },
    {
        "id": "ibm-data-analyst",
        "title": "Nhà phân tích dữ liệu của IBM",
        "official_title": "IBM Data Analyst Professional Certificate",
        "provider": "IBM",
        "mark": "IBM",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "3.0",
        "theme": "ibm-data",
        "summary": "Học Excel, Python, SQL và các công cụ phân tích dữ liệu của IBM qua bài tập thực hành và dự án xây dựng hồ sơ năng lực.",
    },
    {
        "id": "google-ai-for-healthcare-professionals",
        "title": "Google AI dành cho chuyên gia chăm sóc sức khỏe",
        "official_title": "Google AI for Healthcare Professionals Specialization",
        "provider": "Google",
        "mark": "G",
        "kind": "Chuyên ngành",
        "rating": "4.7",
        "theme": "healthcare",
        "summary": "Tìm hiểu cách sử dụng AI có trách nhiệm trong chăm sóc sức khỏe, hỗ trợ giao tiếp với bệnh nhân và giảm bớt công việc hành chính.",
    },
    {
        "id": "ibm-enterprise-ai-transformation-and-consulting",
        "title": "Tư vấn và chuyển đổi AI doanh nghiệp của IBM",
        "official_title": "IBM Enterprise AI Transformation and Consulting Professional Certificate",
        "provider": "IBM",
        "mark": "IBM",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.6",
        "theme": "enterprise-ai",
        "summary": "Học cách đánh giá cơ hội AI, mức độ sẵn sàng của tổ chức, xây dựng lộ trình chuyển đổi và trình bày đề xuất với lãnh đạo.",
    },
    {
        "id": "microsoft-excel-for-beginners",
        "title": "Microsoft Excel cho người mới bắt đầu",
        "official_title": "Microsoft Excel for Beginners Professional Certificate",
        "provider": "Microsoft",
        "mark": "▦",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.7",
        "theme": "excel",
        "summary": "Phát triển kỹ năng Excel từ công thức, bảng và biểu đồ đến PivotTable, Power Query, mô hình dữ liệu và phân tích có AI hỗ trợ.",
    },
    {
        "id": "generative-ai-for-growth-marketing",
        "title": "AI tạo sinh cho tiếp thị tăng trưởng",
        "official_title": "Generative AI for Growth Marketing Specialization",
        "provider": "Nhiều giảng viên",
        "mark": "AI",
        "kind": "Chuyên ngành",
        "rating": "4.7",
        "theme": "growth-marketing",
        "summary": "Ứng dụng AI tạo sinh để xây dựng chiến lược tăng trưởng, tạo nội dung, tự động hóa quy trình và tối ưu chiến dịch tiếp thị.",
    },
    {
        "id": "generative-ai-strategic-leader",
        "title": "AI tạo sinh dành cho lãnh đạo chiến lược",
        "official_title": "Generative AI for Strategic Leaders Specialization",
        "provider": "Vanderbilt University",
        "mark": "V",
        "kind": "Chuyên ngành",
        "rating": "4.8",
        "theme": "strategic-ai",
        "summary": "Khám phá cách lãnh đạo ứng dụng AI tạo sinh, nghiên cứu chuyên sâu và hệ thống AI dạng tác tử để hỗ trợ quyết định chiến lược.",
    },
    {
        "id": "google-cloud-ai-agents-foundations-enterprise-scale",
        "title": "Tác tử AI trên Google Cloud: từ nền tảng đến quy mô doanh nghiệp",
        "official_title": "Google Cloud AI Agents: Foundations to Enterprise Scale",
        "provider": "Google Cloud",
        "mark": "☁",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.7",
        "theme": "cloud-agents",
        "summary": "Thiết kế, xây dựng và triển khai tác tử AI với Gemini Enterprise, MCP, Vertex AI Agent Engine và Cloud Run.",
    },
    {
        "id": "university-michigan-python-everybody",
        "title": "Lập trình Python cho mọi người",
        "official_title": "Python for Everybody Specialization",
        "provider": "University of Michigan",
        "mark": "M",
        "kind": "Chuyên ngành",
        "rating": "4.8",
        "theme": "python",
        "summary": "Học những kiến thức nền tảng về lập trình Python, cấu trúc dữ liệu, truy cập web và cơ sở dữ liệu qua bài tập thực hành.",
    },
    {
        "id": "google-project-management",
        "title": "Quản lý dự án của Google",
        "official_title": "Google Project Management Professional Certificate",
        "provider": "Google",
        "mark": "G",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.8",
        "theme": "project-management",
        "summary": "Tìm hiểu cách lập kế hoạch dự án, phối hợp nhóm, quản lý rủi ro và áp dụng phương pháp Agile trong công việc.",
    },
    {
        "id": "ibm-cybersecurity-analyst",
        "title": "Nhà phân tích an ninh mạng của IBM",
        "official_title": "IBM Cybersecurity Analyst Professional Certificate",
        "provider": "IBM",
        "mark": "IBM",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.6",
        "theme": "cybersecurity",
        "summary": "Phát triển kỹ năng bảo mật mạng, phân tích mối đe dọa, ứng phó sự cố và sử dụng công cụ an ninh trong phòng lab.",
    },
    {
        "id": "meta-front-end-developer",
        "title": "Nhà phát triển giao diện người dùng Meta",
        "official_title": "Meta Front-End Developer Professional Certificate",
        "provider": "Meta",
        "mark": "M",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.7",
        "theme": "frontend",
        "summary": "Học HTML, CSS, JavaScript và React để xây dựng giao diện web tương tác, đồng thời thực hành kiểm soát phiên bản và quy trình phát triển.",
    },
    {
        "id": "google-ux-design",
        "title": "Thiết kế trải nghiệm người dùng của Google",
        "official_title": "Google UX Design Professional Certificate",
        "provider": "Google",
        "mark": "G",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.8",
        "theme": "ux-design",
        "summary": "Thực hành nghiên cứu người dùng, xây dựng wireframe, tạo nguyên mẫu và kiểm thử thiết kế cho sản phẩm số.",
    },
    {
        "id": "google-it-support",
        "title": "Hỗ trợ CNTT của Google",
        "official_title": "Google IT Support Professional Certificate",
        "provider": "Google",
        "mark": "G",
        "kind": "Chứng chỉ Chuyên môn",
        "rating": "4.8",
        "theme": "it-support",
        "summary": "Tìm hiểu hỗ trợ kỹ thuật, hệ điều hành, mạng máy tính, quản trị hệ thống và bảo mật thông tin ở cấp độ nền tảng.",
    },
    {
        "id": "machine-learning-specialization",
        "title": "Chuyên ngành Học máy",
        "official_title": "Machine Learning Specialization",
        "provider": "DeepLearning.AI và Stanford Online",
        "mark": "ML",
        "kind": "Chuyên ngành",
        "rating": "4.9",
        "theme": "machine-learning",
        "summary": "Khám phá các mô hình học máy có giám sát, mạng nơ-ron và phương pháp học không giám sát qua bài tập lập trình.",
    },
    {
        "id": "google-cloud-generative-ai-introduction",
        "title": "Nhập môn AI tạo sinh",
        "official_title": "Introduction to Generative AI",
        "provider": "Google Cloud",
        "mark": "☁",
        "kind": "Khóa học",
        "rating": "4.7",
        "theme": "generative-ai-intro",
        "summary": "Làm quen với mô hình tạo sinh, cách thức hoạt động, ứng dụng phổ biến và những nguyên tắc sử dụng AI có trách nhiệm.",
    },
    {
        "id": "yale-financial-markets",
        "title": "Thị trường tài chính",
        "official_title": "Financial Markets",
        "provider": "Yale University",
        "mark": "Y",
        "kind": "Khóa học",
        "rating": "4.8",
        "theme": "finance",
        "summary": "Tìm hiểu các nguyên tắc của thị trường tài chính, quản lý rủi ro, hành vi nhà đầu tư và vai trò của các tổ chức tài chính.",
    },
)


def normalize_search_text(value: str) -> str:
    decomposed = unicodedata.normalize("NFKD", value.casefold().replace("đ", "d"))
    return "".join(character for character in decomposed if not unicodedata.combining(character))


@contextmanager
def connect_database() -> Iterator[sqlite3.Connection]:
    DATABASE.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DATABASE, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 10000")
    try:
        with connection:
            yield connection
    finally:
        connection.close()


def initialize_database() -> None:
    with connect_database() as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL COLLATE NOCASE UNIQUE,
                password_hash TEXT NOT NULL,
                created_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token_hash TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                expires_at INTEGER NOT NULL,
                created_at INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
            CREATE TABLE IF NOT EXISTS courses (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                provider TEXT NOT NULL,
                mark TEXT NOT NULL,
                kind TEXT NOT NULL,
                rating TEXT NOT NULL,
                theme TEXT NOT NULL,
                summary TEXT NOT NULL,
                title_search TEXT NOT NULL,
                official_title_search TEXT NOT NULL DEFAULT '',
                search_text TEXT NOT NULL
            );
            """
        )
        course_columns = {
            row["name"] for row in connection.execute("PRAGMA table_info(courses)").fetchall()
        }
        if "official_title_search" not in course_columns:
            connection.execute(
                "ALTER TABLE courses ADD COLUMN official_title_search TEXT NOT NULL DEFAULT ''"
            )
        for course in COURSE_CATALOG:
            searchable_text = normalize_search_text(
                    f"{course['title']} {course['official_title']}"
            )
            connection.execute(
                """
                INSERT INTO courses (
                    id, title, provider, mark, kind, rating, theme, summary,
                    title_search, official_title_search, search_text
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    title = excluded.title,
                    provider = excluded.provider,
                    mark = excluded.mark,
                    kind = excluded.kind,
                    rating = excluded.rating,
                    theme = excluded.theme,
                    summary = excluded.summary,
                    title_search = excluded.title_search,
                    official_title_search = excluded.official_title_search,
                    search_text = excluded.search_text
                """,
                (
                    course["id"],
                    course["title"],
                    course["provider"],
                    course["mark"],
                    course["kind"],
                    course["rating"],
                    course["theme"],
                    course["summary"],
                    normalize_search_text(course["title"]),
                    normalize_search_text(course["official_title"]),
                    searchable_text,
                ),
            )


def hash_password(password: str, salt: bytes | None = None) -> str:
    salt = salt or secrets.token_bytes(16)
    derived = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=2**14, r=8, p=1, dklen=64)
    return f"scrypt$16384$8$1${salt.hex()}${derived.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        algorithm, n, r, p, salt_hex, digest_hex = stored_hash.split("$")
        if algorithm != "scrypt":
            return False
        derived = hashlib.scrypt(
            password.encode("utf-8"),
            salt=bytes.fromhex(salt_hex),
            n=int(n),
            r=int(r),
            p=int(p),
            dklen=len(bytes.fromhex(digest_hex)),
        )
    except (ValueError, TypeError):
        return False
    return hmac.compare_digest(derived.hex(), digest_hex)


DUMMY_PASSWORD_HASH = hash_password("invalid-login-placeholder")


def public_user(row: sqlite3.Row) -> dict[str, int | str]:
    return {"id": row["id"], "name": row["name"], "email": row["email"]}


class AppHandler(SimpleHTTPRequestHandler):
    server_version = "CourseraLocal/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "same-origin")
        origin = self.headers.get("Origin", "").rstrip("/")
        if origin and origin in ALLOWED_CORS_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Credentials", "true")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Accept")
            self.send_header("Access-Control-Max-Age", "600")
            self.send_header("Vary", "Origin")
        if Path(urlsplit(self.path).path).suffix.lower() in {".html", ".js", ".css"}:
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def translate_path(self, path: str) -> str:
        parsed_path = unquote(urlsplit(path).path)
        parts = Path(parsed_path.lstrip("/")).parts
        if any(part in {"data", ".git", "__pycache__", "tests"} for part in parts):
            return str(ROOT / "__not_found__")
        if parts and parts[0] == "server.py":
            return str(ROOT / "__not_found__")
        return super().translate_path(path)

    def do_GET(self) -> None:
        path = urlsplit(self.path).path
        if path == "/api/health":
            try:
                with connect_database() as connection:
                    connection.execute("SELECT 1")
            except sqlite3.Error:
                self.send_json(503, {"status": "unavailable"})
                return
            self.send_json(200, {"status": "ok"})
        elif path == "/api/session":
            self.handle_session()
        elif path == "/api/courses":
            self.handle_course_search()
        elif path.startswith("/api/"):
            self.send_json(404, {"error": "Not found."})
        else:
            super().do_GET()

    def do_OPTIONS(self) -> None:
        if not urlsplit(self.path).path.startswith("/api/"):
            self.send_json(404, {"error": "Not found."})
            return
        origin = self.headers.get("Origin", "").rstrip("/")
        if origin not in ALLOWED_CORS_ORIGINS:
            self.send_json(403, {"error": "Request origin was rejected."})
            return
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def handle_course_search(self) -> None:
        query = parse_qs(urlsplit(self.path).query).get("q", [""])[0].strip()
        if len(query) > 100:
            self.send_json(400, {"error": "Search terms must be 100 characters or fewer."})
            return
        if not query:
            self.send_json(200, {"courses": []})
            return

        normalized_query = " ".join(normalize_search_text(query).split())
        terms = []
        for term in normalized_query.split():
            escaped_term = term.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
            terms.append(f"%{escaped_term}%")
        escaped_query = normalized_query.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        full_pattern = f"%{escaped_query}%"
        match_terms = " AND ".join("search_text LIKE ? ESCAPE '\\'" for _ in terms)
        with connect_database() as connection:
            rows = connection.execute(
                f"""
                SELECT id, title, provider, mark, kind, rating, theme, summary
                FROM courses
                WHERE {match_terms}
                ORDER BY
                    CASE
                        WHEN title_search = ? OR official_title_search = ? THEN 0
                        WHEN title_search LIKE ? ESCAPE '\\'
                            OR official_title_search LIKE ? ESCAPE '\\' THEN 1
                        ELSE 2
                    END,
                    title COLLATE NOCASE
                LIMIT 6
                """,
                (
                    *terms,
                    normalized_query,
                    normalized_query,
                    full_pattern,
                    full_pattern,
                ),
            ).fetchall()
        self.send_json(200, {"courses": [dict(row) for row in rows]})

    def do_POST(self) -> None:
        path = urlsplit(self.path).path
        routes = {
            "/api/register": self.handle_register,
            "/api/login": self.handle_login,
            "/api/logout": self.handle_logout,
        }
        handler = routes.get(path)
        if handler:
            if not self.has_same_origin():
                self.send_json(403, {"error": "Request origin was rejected."})
                return
            handler()
        elif path.startswith("/api/"):
            self.send_json(404, {"error": "Not found."})
        else:
            self.send_json(405, {"error": "Method not allowed."}, extra_headers={"Allow": "GET"})

    def has_same_origin(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        parsed_origin = urlsplit(origin)
        return (
            parsed_origin.scheme in {"http", "https"}
            and parsed_origin.netloc.casefold() == self.headers.get("Host", "").casefold()
        ) or origin.rstrip("/") in ALLOWED_CORS_ORIGINS

    def read_json(self) -> dict:
        if self.headers.get_content_type() != "application/json":
            self.send_json(415, {"error": "Send the form as JSON."})
            return {}
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_json(400, {"error": "Invalid request."})
            return {}
        if length < 1 or length > MAX_REQUEST_BYTES:
            self.send_json(413 if length > MAX_REQUEST_BYTES else 400, {"error": "Invalid request size."})
            return {}
        try:
            data = json.loads(self.rfile.read(length))
        except (json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(400, {"error": "Invalid request."})
            return {}
        if not isinstance(data, dict):
            self.send_json(400, {"error": "Invalid request."})
            return {}
        return data

    def send_json(
        self,
        status: int,
        data: dict,
        cookie: str | None = None,
        extra_headers: dict[str, str] | None = None,
    ) -> None:
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        for name, value in (extra_headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(payload)

    def session_token(self) -> str | None:
        cookie_header = self.headers.get("Cookie")
        if not cookie_header:
            return None
        cookie = http.cookies.SimpleCookie()
        try:
            cookie.load(cookie_header)
        except http.cookies.CookieError:
            return None
        morsel = cookie.get("coursera_session")
        return morsel.value if morsel else None

    def cookie_value(self, token: str, max_age: int = SESSION_SECONDS) -> str:
        same_site = COOKIE_SAMESITE
        if same_site not in {"Lax", "Strict", "None"}:
            same_site = "Lax"
        secure_attribute = "; Secure" if COOKIE_SECURE or same_site == "None" else ""
        return (
            f"coursera_session={token}; Path=/; Max-Age={max_age}; HttpOnly; "
            f"SameSite={same_site}{secure_attribute}"
        )

    def handle_session(self) -> None:
        token = self.session_token()
        if not token:
            self.send_json(200, {"user": None})
            return
        token_hash = hashlib.sha256(token.encode("ascii", "ignore")).hexdigest()
        now = int(time.time())
        with connect_database() as connection:
            row = connection.execute(
                """
                SELECT users.id, users.name, users.email
                FROM sessions JOIN users ON users.id = sessions.user_id
                WHERE sessions.token_hash = ? AND sessions.expires_at > ?
                """,
                (token_hash, now),
            ).fetchone()
        self.send_json(200, {"user": public_user(row) if row else None})

    def create_session(self, user_id: int) -> str:
        token = secrets.token_urlsafe(32)
        now = int(time.time())
        with connect_database() as connection:
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (now,))
            connection.execute(
                "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
                (hashlib.sha256(token.encode("ascii")).hexdigest(), user_id, now + SESSION_SECONDS, now),
            )
        return token

    def login_bucket(self) -> deque[float]:
        now = time.monotonic()
        bucket = LOGIN_ATTEMPTS[self.client_address[0]]
        while bucket and now - bucket[0] > 15 * 60:
            bucket.popleft()
        return bucket

    def handle_register(self) -> None:
        data = self.read_json()
        if not data:
            return
        name = data.get("name")
        email = data.get("email")
        password = data.get("password")
        if not all(isinstance(value, str) for value in (name, email, password)):
            self.send_json(400, {"error": "Enter your name, email, and password."})
            return
        name, email = name.strip(), email.strip().lower()
        if not 1 <= len(name) <= 80 or len(email) > 254 or not EMAIL_PATTERN.fullmatch(email):
            self.send_json(400, {"error": "Enter a valid name and email address."})
            return
        if not 8 <= len(password) <= 128:
            self.send_json(400, {"error": "Password must be between 8 and 128 characters."})
            return

        now = int(time.time())
        try:
            with connect_database() as connection:
                cursor = connection.execute(
                    "INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
                    (name, email, hash_password(password), now),
                )
                user_id = cursor.lastrowid
                row = connection.execute(
                    "SELECT id, name, email FROM users WHERE id = ?", (user_id,)
                ).fetchone()
        except sqlite3.IntegrityError:
            self.send_json(409, {"error": "Unable to create an account with that email."})
            return
        token = self.create_session(user_id)
        self.send_json(201, {"user": public_user(row)}, cookie=self.cookie_value(token))

    def handle_login(self) -> None:
        data = self.read_json()
        if not data:
            return
        email = data.get("email")
        password = data.get("password")
        if not isinstance(email, str) or not isinstance(password, str) or len(password) > 128:
            self.send_json(400, {"error": "Enter a valid email and password."})
            return
        bucket = self.login_bucket()
        if len(bucket) >= 10:
            self.send_json(429, {"error": "Too many sign-in attempts. Try again in 15 minutes."})
            return

        with connect_database() as connection:
            row = connection.execute(
                "SELECT id, name, email, password_hash FROM users WHERE email = ?",
                (email.strip().lower(),),
            ).fetchone()
        stored_hash = row["password_hash"] if row else DUMMY_PASSWORD_HASH
        valid_password = verify_password(password, stored_hash)
        if not row or not valid_password:
            bucket.append(time.monotonic())
            self.send_json(401, {"error": "Email or password is incorrect."})
            return

        LOGIN_ATTEMPTS.pop(self.client_address[0], None)
        token = self.create_session(row["id"])
        self.send_json(
            200,
            {"user": public_user(row)},
            cookie=self.cookie_value(token),
        )

    def handle_logout(self) -> None:
        token = self.session_token()
        if token:
            token_hash = hashlib.sha256(token.encode("ascii", "ignore")).hexdigest()
            with connect_database() as connection:
                connection.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash,))
        self.send_json(200, {"user": None}, cookie=self.cookie_value("", max_age=0))


class AppServer(ThreadingHTTPServer):
    allow_reuse_address = os.name != "nt"

    def server_bind(self) -> None:
        if os.name == "nt":
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


def main() -> None:
    initialize_database()
    server = AppServer((HOST, PORT), AppHandler)
    print(f"Coursera project running at http://{HOST}:{PORT}/index.html")
    print(f"SQLite database: {DATABASE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

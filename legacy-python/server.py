from __future__ import annotations

import argparse
import html
import json
import mimetypes
import os
import re
import sqlite3
from contextlib import contextmanager
from datetime import UTC, datetime
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Iterator
from urllib.parse import unquote, urlparse


ROOT = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
DATA_DIR = ROOT / "data"
DB_PATH = DATA_DIR / "blog.db"


PROFILE = {
    "name": "朱仡轩",
    "handle": "Euler ZYX",
    "role": "人工智能与金融统计 · 量化研究",
    "bio": "关注量化投资、人工智能与数据科学，用模型理解市场，也用文字记录思考。",
    "location": "上海",
    "status": "上海财经大学硕士在读",
    "focus": ["量化研究", "AI Agent", "数据科学", "金融文本分析"],
    "education": [
        {
            "school": "上海财经大学",
            "degree": "人工智能与金融统计 · 硕士",
            "period": "2025 — 至今",
        },
        {
            "school": "上海财经大学",
            "degree": "商务分析 · 本科",
            "period": "2021 — 2025",
        },
    ],
    "experience": [
        {"company": "上海红墙泰和基金管理有限公司", "role": "量化研究实习生", "year": "2026"},
        {"company": "上海尚郡投资管理有限公司", "role": "AI 量化研究员", "year": "2025"},
        {"company": "上海本翼资产管理有限公司", "role": "量化策略研究员", "year": "2024"},
    ],
    "highlights": [
        "全国高中数学联赛一等奖（省级赛区）",
        "上海财经大学优秀毕业论文、优秀毕业生",
        "中国绿色金融学术年会优秀论文",
        "Kaggle 标准问分类任务第三名",
    ],
}


POSTS = [
    {
        "slug": "hello-models-markets",
        "title": "你好，模型与市场",
        "excerpt": "为什么我想在这里同时记录量化研究、AI 实践与真实世界里的判断。",
        "content": """<p>这是这间数字书房的第一篇文章。</p>
<p>我关心的问题看起来横跨了两个世界：一边是模型、算法和代码，另一边是市场、行为与不确定性。但它们真正交汇的地方，恰好是我最感兴趣的部分——如何从噪声中提取信号，又如何对信号保持克制。</p>
<h2>为什么写作</h2>
<p>研究的结果可能是一条因子、一段回测或一个 Agent；写作则迫使我把假设、证据和边界讲清楚。这里会记录项目复盘、论文笔记，也会保留那些尚未成熟的想法。</p>
<blockquote>模型给出答案，研究者负责理解答案成立的条件。</blockquote>
<p>愿这里的每次更新，都比上一次多一点诚实，也多一点洞察。</p>""",
        "category": "随笔",
        "published_at": "2026-07-26",
        "read_time": 3,
        "featured": 1,
    },
    {
        "slug": "rag-for-quant-research",
        "title": "把 RAG 放进量化研究工作流",
        "excerpt": "从策略检索、复盘到反思：一个本地知识库如何成为研究员的第二大脑。",
        "content": """<p>量化团队积累的策略报告、回测记录和会议纪要通常散落在不同位置。RAG 的价值不只是“问文档”，而是把历史证据带回当前决策。</p>
<h2>一个可用的最小闭环</h2>
<p>先统一文档结构与元数据，再按研究问题检索，最后要求模型在回答中标出证据与时间。多智能体架构可以分别承担检索、质疑和总结，但每个角色都必须共享可追溯的事实来源。</p>
<h2>最容易被忽略的部分</h2>
<p>金融知识会快速过期。索引需要版本管理，回测结论也必须附带样本区间与交易成本。没有这些约束，流畅的回答反而更危险。</p>""",
        "category": "AI 实践",
        "published_at": "2026-06-18",
        "read_time": 6,
        "featured": 0,
    },
    {
        "slug": "from-orderbook-to-factor",
        "title": "从订单簿到因子：微观结构研究笔记",
        "excerpt": "面对毫秒级行情，如何把交易行为还原为可以验证的因子假设。",
        "content": """<p>高频数据的难点从来不只是数据量。字段定义、时间对齐和撮合规则中的一个小偏差，都可能制造漂亮但不可交易的信号。</p>
<h2>先解释，再组合</h2>
<p>我更愿意先把每个字段连接到一种可能的交易行为：主动买入是否持续、盘口是否快速补充、订单撤销是否集中。只有解释能够站住脚，才进入算子组合与遗传优化。</p>
<p>自动化因子挖掘提高了搜索效率，但样本外稳定性、容量与冲击成本仍然需要人工把关。</p>""",
        "category": "量化研究",
        "published_at": "2026-05-09",
        "read_time": 5,
        "featured": 0,
    },
    {
        "slug": "fomc-finbert-sp500",
        "title": "FOMC 会议纪要、FinBERT 与标普 500",
        "excerpt": "一次金融文本研究的完整路径：采集、清洗、情绪量化与相关性分析。",
        "content": """<p>宏观文本并不直接等于交易信号。研究从 Scrapy 分布式采集开始，经过文本清理，再由 FinBERT 提取情绪特征，并与标普 500 的季度表现进行对照。</p>
<h2>相关不等于因果</h2>
<p>会议纪要往往是经济环境的滞后描述，市场也可能提前定价。因此结果更适合帮助解释市场状态，而不是单独驱动交易。严谨的时间切分与稳健性检验，是这类研究可信度的核心。</p>""",
        "category": "研究笔记",
        "published_at": "2026-03-21",
        "read_time": 7,
        "featured": 0,
    },
]


@contextmanager
def connect() -> Iterator[sqlite3.Connection]:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with connect() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS posts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT UNIQUE NOT NULL,
                title TEXT NOT NULL,
                excerpt TEXT NOT NULL,
                content TEXT NOT NULL,
                category TEXT NOT NULL,
                published_at TEXT NOT NULL,
                read_time INTEGER NOT NULL,
                featured INTEGER NOT NULL DEFAULT 0
            );
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                content TEXT NOT NULL,
                created_at TEXT NOT NULL,
                ip_address TEXT NOT NULL
            );
            """
        )
        count = conn.execute("SELECT COUNT(*) FROM posts").fetchone()[0]
        if count == 0:
            conn.executemany(
                """INSERT INTO posts
                (slug, title, excerpt, content, category, published_at, read_time, featured)
                VALUES (:slug, :title, :excerpt, :content, :category, :published_at, :read_time, :featured)""",
                POSTS,
            )


class BlogHandler(SimpleHTTPRequestHandler):
    server_version = "EulerBlog/1.0"

    def log_message(self, fmt: str, *args: object) -> None:
        print(f"[{self.log_date_time_string()}] {self.address_string()} {fmt % args}")

    def _json(self, payload: object, status: int = HTTPStatus.OK) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def _error(self, status: int, message: str) -> None:
        self._json({"ok": False, "error": message}, status)

    def _serve_file(self, requested: str) -> None:
        relative = requested.lstrip("/") or "index.html"
        candidate = (PUBLIC_DIR / relative).resolve()
        try:
            candidate.relative_to(PUBLIC_DIR.resolve())
        except ValueError:
            self._error(HTTPStatus.FORBIDDEN, "Forbidden")
            return
        if not candidate.is_file():
            candidate = PUBLIC_DIR / "index.html"
        data = candidate.read_bytes()
        mime, _ = mimetypes.guess_type(candidate.name)
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", f"{mime or 'application/octet-stream'}; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        path = unquote(urlparse(self.path).path)
        if path == "/api/health":
            self._json({"ok": True, "service": "euler-blog", "time": datetime.now(UTC).isoformat()})
            return
        if path == "/api/profile":
            self._json(PROFILE)
            return
        if path == "/api/posts":
            with connect() as conn:
                rows = conn.execute(
                    """SELECT slug, title, excerpt, category, published_at, read_time, featured
                    FROM posts ORDER BY published_at DESC"""
                ).fetchall()
            self._json({"items": [dict(row) for row in rows], "count": len(rows)})
            return
        match = re.fullmatch(r"/api/posts/([a-z0-9-]+)", path)
        if match:
            with connect() as conn:
                row = conn.execute(
                    """SELECT slug, title, excerpt, content, category, published_at, read_time, featured
                    FROM posts WHERE slug = ?""",
                    (match.group(1),),
                ).fetchone()
            if not row:
                self._error(HTTPStatus.NOT_FOUND, "文章不存在")
                return
            self._json(dict(row))
            return
        if path.startswith("/api/"):
            self._error(HTTPStatus.NOT_FOUND, "接口不存在")
            return
        self._serve_file(path)

    def do_POST(self) -> None:
        path = unquote(urlparse(self.path).path)
        if path != "/api/messages":
            self._error(HTTPStatus.NOT_FOUND, "接口不存在")
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._error(HTTPStatus.BAD_REQUEST, "请求长度无效")
            return
        if length <= 0 or length > 10_000:
            self._error(HTTPStatus.BAD_REQUEST, "请求内容为空或过长")
            return
        try:
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
        except (json.JSONDecodeError, UnicodeDecodeError):
            self._error(HTTPStatus.BAD_REQUEST, "JSON 格式无效")
            return

        name = html.escape(str(payload.get("name", "")).strip())[:50]
        email = str(payload.get("email", "")).strip().lower()[:120]
        content = html.escape(str(payload.get("content", "")).strip())[:1000]
        if len(name) < 2 or len(content) < 5:
            self._error(HTTPStatus.BAD_REQUEST, "姓名至少 2 个字符，留言至少 5 个字符")
            return
        if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
            self._error(HTTPStatus.BAD_REQUEST, "请填写有效邮箱")
            return

        ip = self.client_address[0]
        with connect() as conn:
            recent = conn.execute(
                "SELECT COUNT(*) FROM messages WHERE ip_address = ? AND created_at > datetime('now', '-1 minute')",
                (ip,),
            ).fetchone()[0]
            if recent >= 3:
                self._error(HTTPStatus.TOO_MANY_REQUESTS, "留言太频繁，请稍后再试")
                return
            conn.execute(
                "INSERT INTO messages (name, email, content, created_at, ip_address) VALUES (?, ?, ?, ?, ?)",
                (name, email, content, datetime.now(UTC).strftime("%Y-%m-%d %H:%M:%S"), ip),
            )
        self._json({"ok": True, "message": "留言已收到，感谢你的来信。"}, HTTPStatus.CREATED)


def main() -> None:
    parser = argparse.ArgumentParser(description="Euler ZYX personal blog")
    parser.add_argument("--host", default=os.getenv("HOST", "127.0.0.1"))
    parser.add_argument("--port", type=int, default=int(os.getenv("PORT", "8000")))
    args = parser.parse_args()
    init_db()
    server = ThreadingHTTPServer((args.host, args.port), BlogHandler)
    print(f"Euler Blog running at http://{args.host}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

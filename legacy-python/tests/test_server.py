from __future__ import annotations

import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import server


class BlogIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.temp_dir = tempfile.TemporaryDirectory()
        server.DB_PATH = Path(cls.temp_dir.name) / "test.db"
        server.init_db()
        cls.httpd = server.ThreadingHTTPServer(("127.0.0.1", 0), server.BlogHandler)
        cls.base_url = f"http://127.0.0.1:{cls.httpd.server_port}"
        cls.thread = threading.Thread(target=cls.httpd.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls) -> None:
        cls.httpd.shutdown()
        cls.httpd.server_close()
        cls.thread.join(timeout=2)
        cls.temp_dir.cleanup()

    def get_json(self, path: str) -> tuple[int, dict]:
        with urlopen(self.base_url + path, timeout=3) as response:
            return response.status, json.load(response)

    def post_message(self, payload: dict) -> tuple[int, dict]:
        request = Request(
            self.base_url + "/api/messages",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urlopen(request, timeout=3) as response:
                return response.status, json.load(response)
        except HTTPError as error:
            return error.code, json.load(error)

    def test_health_and_profile(self) -> None:
        status, health = self.get_json("/api/health")
        self.assertEqual(status, 200)
        self.assertTrue(health["ok"])
        _, profile = self.get_json("/api/profile")
        self.assertEqual(profile["name"], "朱仡轩")
        self.assertNotIn("phone", profile)

    def test_posts_and_article(self) -> None:
        _, posts = self.get_json("/api/posts")
        self.assertEqual(posts["count"], 4)
        _, article = self.get_json("/api/posts/hello-models-markets")
        self.assertEqual(article["category"], "随笔")

    def test_message_validation(self) -> None:
        status, result = self.post_message(
            {"name": "测试用户", "email": "test@example.com", "content": "这是一条测试留言。"}
        )
        self.assertEqual(status, 201)
        self.assertTrue(result["ok"])
        status, result = self.post_message({"name": "A", "email": "bad", "content": "x"})
        self.assertEqual(status, 400)
        self.assertFalse(result["ok"])

    def test_homepage(self) -> None:
        with urlopen(self.base_url + "/", timeout=3) as response:
            content = response.read().decode("utf-8")
        self.assertIn("Euler ZYX", content)
        self.assertIn("在模型与市场之间", content)


if __name__ == "__main__":
    unittest.main()


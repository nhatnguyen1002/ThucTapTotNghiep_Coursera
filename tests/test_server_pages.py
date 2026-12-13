from __future__ import annotations

import unittest
import urllib.error
import urllib.request

import server
from support import RunningApp


class ServerPageTests(unittest.TestCase):
    def test_pages_and_assets_are_served(self) -> None:
        paths = (
            "/index.html",
            "/course.html?id=google-ai",
            "/learn-ai.html",
            "/learn-ibm.html",
            "/learn-healthcare.html",
            "/learn-ibm-enterprise-ai.html",
            "/learn-excel.html",
            "/learn-growth-marketing.html",
            "/learn-python.html",
            "/learn-cybersecurity.html",
            "/learn-meta-frontend.html",
            "/css/learning.css",
            "/js/main.js",
            "/js/deployment-config.js",
            "/js/google-ai-course.js",
            "/js/ibm-data-course.js",
            "/js/google-healthcare-course.js",
            "/js/ibm-enterprise-ai-course.js",
            "/js/microsoft-excel-course.js",
            "/js/growth-marketing-course.js",
            "/js/python-course.js",
            "/js/ibm-cybersecurity-course.js",
            "/js/meta-frontend-course.js",
            "/assets/brand/vanlang-logo.png",
            "/assets/videos/google-data-analytics-python-intro.mp4",
        )
        with RunningApp() as base_url:
            for path in paths:
                with self.subTest(path=path):
                    with urllib.request.urlopen(base_url + path, timeout=5) as response:
                        self.assertEqual(response.status, 200)
                        if path.endswith(".mp4"):
                            self.assertTrue(response.headers.get("Content-Type", "").startswith("video/mp4"))
                            self.assertGreater(int(response.headers.get("Content-Length", "0")), 0)
                            self.assertGreater(len(response.read()), 0)
                        else:
                            self.assertGreater(len(response.read()), 0)
                        if path in {"/index.html", "/js/main.js"}:
                            self.assertEqual(response.headers.get("Cache-Control"), "no-store")

    def test_second_server_cannot_claim_the_same_port(self) -> None:
        with RunningApp() as base_url:
            port = int(base_url.rsplit(":", 1)[1])
            with self.assertRaises(OSError):
                server.AppServer(("127.0.0.1", port), server.AppHandler)


if __name__ == "__main__":
    unittest.main()

from __future__ import annotations

import unittest
import urllib.error
import urllib.request

import server
from support import RunningApp


class StaticBoundaryTests(unittest.TestCase):
    def test_api_health_check_reports_database_availability(self) -> None:
        with RunningApp() as base_url:
            with urllib.request.urlopen(base_url + "/api/health", timeout=5) as response:
                self.assertEqual(response.status, 200)
                self.assertEqual(response.read(), b'{"status": "ok"}')

    def test_private_paths_and_unknown_api_routes_are_hidden(self) -> None:
        with RunningApp() as base_url:
            for path in ("/server.py", "/data/accounts.sqlite3", "/__pycache__/server.pyc", "/api/unknown"):
                with self.subTest(path=path):
                    with self.assertRaises(urllib.error.HTTPError) as error:
                        urllib.request.urlopen(base_url + path, timeout=5)
                    self.assertEqual(error.exception.code, 404)
                    error.exception.close()

    def test_auth_rejects_cross_origin_post(self) -> None:
        with RunningApp() as base_url:
            request = urllib.request.Request(
                base_url + "/api/login",
                data=b'{"email":"nobody@example.test","password":"irrelevant"}',
                headers={
                    "Content-Type": "application/json",
                    "Origin": "http://attacker.example",
                },
                method="POST",
            )
            with self.assertRaises(urllib.error.HTTPError) as error:
                urllib.request.urlopen(request, timeout=5)
            self.assertEqual(error.exception.code, 403)
            error.exception.close()

    def test_configured_frontend_origin_can_preflight_and_post_with_credentials(self) -> None:
        allowed_origin = "https://nhatnguyen1002.github.io"
        previous_origins = server.ALLOWED_CORS_ORIGINS
        server.ALLOWED_CORS_ORIGINS = {allowed_origin}
        try:
            with RunningApp() as base_url:
                preflight = urllib.request.Request(
                    base_url + "/api/register",
                    headers={
                        "Origin": allowed_origin,
                        "Access-Control-Request-Method": "POST",
                        "Access-Control-Request-Headers": "content-type",
                    },
                    method="OPTIONS",
                )
                with urllib.request.urlopen(preflight, timeout=5) as response:
                    self.assertEqual(response.status, 204)
                    self.assertEqual(response.headers["Access-Control-Allow-Origin"], allowed_origin)
                    self.assertEqual(response.headers["Access-Control-Allow-Credentials"], "true")

                request = urllib.request.Request(
                    base_url + "/api/register",
                    data=b'{"name":"Pages User","email":"pages@example.test","password":"valid-password"}',
                    headers={"Origin": allowed_origin, "Content-Type": "application/json"},
                    method="POST",
                )
                with urllib.request.urlopen(request, timeout=5) as response:
                    self.assertEqual(response.status, 201)
                    self.assertEqual(response.headers["Access-Control-Allow-Origin"], allowed_origin)
                    self.assertIn("SameSite", response.headers["Set-Cookie"])
        finally:
            server.ALLOWED_CORS_ORIGINS = previous_origins


if __name__ == "__main__":
    unittest.main()

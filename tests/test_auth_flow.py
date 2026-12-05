from __future__ import annotations

import http.cookiejar
import json
import unittest
import urllib.error
import urllib.request

from support import RunningApp


class AuthenticationFlowTests(unittest.TestCase):
    def test_register_session_logout_and_reject_invalid_login(self) -> None:
        with RunningApp() as base_url:
            cookies = http.cookiejar.CookieJar()
            client = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cookies))

            def post(path: str, payload: dict) -> tuple[int, dict]:
                request = urllib.request.Request(
                    base_url + path,
                    data=json.dumps(payload).encode(),
                    headers={"Content-Type": "application/json"},
                    method="POST",
                )
                try:
                    response = client.open(request, timeout=5)
                except urllib.error.HTTPError as error:
                    response = error
                with response:
                    return response.status, json.loads(response.read())

            status, registration = post(
                "/api/register",
                {"name": "Validation User", "email": "validation@example.test", "password": "valid-password"},
            )
            self.assertEqual(status, 201)
            self.assertEqual(registration["user"]["email"], "validation@example.test")
            self.assertTrue(any(cookie.name == "coursera_session" for cookie in cookies))

            with client.open(base_url + "/api/session", timeout=5) as response:
                self.assertEqual(json.loads(response.read())["user"]["email"], "validation@example.test")

            status, duplicate = post(
                "/api/register",
                {"name": "Validation User", "email": "validation@example.test", "password": "valid-password"},
            )
            self.assertEqual(status, 409)
            self.assertIn("error", duplicate)

            status, logout = post("/api/logout", {})
            self.assertEqual(status, 200)
            self.assertIsNone(logout["user"])
            with client.open(base_url + "/api/session", timeout=5) as response:
                self.assertIsNone(json.loads(response.read())["user"])

            status, invalid_login = post(
                "/api/login",
                {"email": "validation@example.test", "password": "incorrect-password"},
            )
            self.assertEqual(status, 401)
            self.assertIn("error", invalid_login)


if __name__ == "__main__":
    unittest.main()

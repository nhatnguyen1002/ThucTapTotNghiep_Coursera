from __future__ import annotations

import unittest
import urllib.error
import urllib.request

from support import RunningApp


class StaticBoundaryTests(unittest.TestCase):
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


if __name__ == "__main__":
    unittest.main()

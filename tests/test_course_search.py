from __future__ import annotations

import json
import unittest
import urllib.error
import urllib.request
from urllib.parse import quote

import server
from support import RunningApp


class CourseSearchTests(unittest.TestCase):
    def test_all_project_courses_are_seeded_into_the_database(self) -> None:
        with RunningApp():
            with server.connect_database() as connection:
                count = connection.execute("SELECT COUNT(*) FROM courses").fetchone()[0]
            self.assertEqual(count, 18)

    def search(self, base_url: str, query: str) -> tuple[int, dict]:
        request = urllib.request.Request(
            base_url + "/api/courses?q=" + quote(query),
            headers={"Accept": "application/json"},
        )
        try:
            response = urllib.request.urlopen(request, timeout=5)
        except urllib.error.HTTPError as error:
            response = error
        with response:
            return response.status, json.loads(response.read())

    def test_search_returns_matching_courses_and_ignores_accents(self) -> None:
        with RunningApp() as base_url:
            status, results = self.search(base_url, "phan tich du lieu")
            self.assertEqual(status, 200)
            self.assertEqual(
                [course["id"] for course in results["courses"]],
                ["ibm-data-analyst", "google-data-analytics"],
            )

            status, results = self.search(base_url, "Google AI")
            self.assertEqual(status, 200)
            self.assertEqual(results["courses"][0]["id"], "google-ai")

            status, results = self.search(base_url, "IBM nhà")
            self.assertEqual(status, 200)
            self.assertEqual(
                [course["id"] for course in results["courses"]],
                ["ibm-cybersecurity-analyst", "ibm-data-analyst"],
            )

            status, results = self.search(base_url, "Cognos")
            self.assertEqual(status, 200)
            self.assertEqual(results["courses"], [])

            status, results = self.search(base_url, "Python cho mọi người")
            self.assertEqual(status, 200)
            self.assertEqual(
                [course["id"] for course in results["courses"]],
                ["university-michigan-python-everybody"],
            )

    def test_search_returns_empty_results_and_rejects_oversized_queries(self) -> None:
        with RunningApp() as base_url:
            status, results = self.search(base_url, "course-that-does-not-exist")
            self.assertEqual(status, 200)
            self.assertEqual(results["courses"], [])

            status, error = self.search(base_url, "x" * 101)
            self.assertEqual(status, 400)
            self.assertIn("error", error)

    def test_search_treats_wildcards_as_literal_characters(self) -> None:
        with RunningApp() as base_url:
            status, results = self.search(base_url, "%")
            self.assertEqual(status, 200)
            self.assertEqual(results["courses"], [])


if __name__ == "__main__":
    unittest.main()

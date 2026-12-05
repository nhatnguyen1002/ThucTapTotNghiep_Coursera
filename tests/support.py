from __future__ import annotations

import tempfile
import threading
from pathlib import Path

import server


class RunningApp:
    def __enter__(self) -> str:
        self.temp_directory = tempfile.TemporaryDirectory()
        self.previous_database = server.DATABASE
        server.DATABASE = Path(self.temp_directory.name) / "accounts.sqlite3"
        server.initialize_database()
        self.httpd = server.AppServer(("127.0.0.1", 0), server.AppHandler)
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()
        return f"http://127.0.0.1:{self.httpd.server_port}"

    def __exit__(self, exc_type, exc_value, traceback) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=5)
        server.DATABASE = self.previous_database
        self.temp_directory.cleanup()

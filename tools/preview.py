"""Local WebGL preview with HTTP compression for scripts and scene data."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
import gzip
import os

DIST = Path(__file__).resolve().parents[1] / "dist"
COMPRESSIBLE = {".js", ".json", ".cconb", ".bin"}


def accepts_gzip(header):
    for entry in header.lower().split(","):
        encoding, _, quality = entry.strip().partition(";")
        if encoding.strip() == "gzip":
            if not quality:
                return True
            try:
                return float(quality.strip().removeprefix("q=")) > 0
            except ValueError:
                return False
    return False


class Preview(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        self.send_header("Vary", "Accept-Encoding")
        super().end_headers()

    def send_head(self):
        path = Path(self.translate_path(self.path))
        if path.suffix not in COMPRESSIBLE or not accepts_gzip(self.headers.get("Accept-Encoding", "")):
            return super().send_head()
        try:
            with path.open("rb") as source:
                stat = os.fstat(source.fileno())
                if stat.st_size < 1024:
                    return super().send_head()
                etag = f'W/"{stat.st_mtime_ns}-{stat.st_size}-gzip"'
                if self.headers.get("If-None-Match") == etag:
                    self.send_response(304)
                    self.send_header("ETag", etag)
                    self.end_headers()
                    return None
                data = gzip.compress(source.read(), compresslevel=4, mtime=0)
        except OSError:
            return super().send_head()

        self.send_response(200)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("ETag", etag)
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        return BytesIO(data)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8173), partial(Preview, directory=DIST)) as server:
        print("WebGL preview: http://127.0.0.1:8173/", flush=True)
        server.serve_forever()

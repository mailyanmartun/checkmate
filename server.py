import json
import os
import secrets
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
rooms = {}
lock = threading.Lock()

class Handler(BaseHTTPRequestHandler):
    def reply(self, status, data, content_type="application/json; charset=utf-8"):
        body = data if isinstance(data, bytes) else json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if urlparse(self.path).path in ("/", "/chess.html"):
            self.reply(200, (ROOT / "chess.html").read_bytes(), "text/html; charset=utf-8")
        elif urlparse(self.path).path == "/ronaldo.png":
            self.reply(200, (ROOT / "ronaldo.png").read_bytes(), "image/png")
        else:
            self.reply(404, {"error": "Not found"})

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 8192:
                raise ValueError()
            data = json.loads(self.rfile.read(length))
            action = urlparse(self.path).path
            with lock:
                if action == "/api/create":
                    code = secrets.token_hex(4).upper()
                    while code in rooms:
                        code = secrets.token_hex(4).upper()
                    token = secrets.token_urlsafe(24)
                    rooms[code] = {"w": token, "b": None, "moves": []}
                    return self.reply(200, {"code": code, "token": token, "color": "w"})
                code = data.get("code", "")
                room = rooms.get(code)
                if not room:
                    return self.reply(404, {"error": "Комната не найдена"})
                if action == "/api/join":
                    if room["b"]:
                        return self.reply(409, {"error": "Комната заполнена"})
                    token = secrets.token_urlsafe(24)
                    room["b"] = token
                    return self.reply(200, {"code": code, "token": token, "color": "b"})
                token = data.get("token")
                side = next((c for c in ("w", "b") if room[c] and room[c] == token), None)
                if not side:
                    return self.reply(403, {"error": "Нет доступа"})
                if action == "/api/state":
                    return self.reply(200, {"moves": room["moves"], "ready": bool(room["b"])})
                if action == "/api/move":
                    moves = room["moves"]
                    if not room["b"] or data.get("version") != len(moves) or side != ("w" if len(moves) % 2 == 0 else "b"):
                        return self.reply(409, {"error": "Подождите своего хода"})
                    m = data.get("m", {})
                    if not all(isinstance(m.get(k), list) and len(m[k]) == 2 and all(type(v) is int and 0 <= v < 8 for v in m[k]) for k in ("from", "to")) or data.get("pr") not in ("q", "r", "b", "n"):
                        raise ValueError()
                    moves.append({"m": m, "pr": data["pr"]})
                    return self.reply(200, {"ok": True})
                self.reply(404, {"error": "Not found"})
        except (ValueError, TypeError, KeyError, AttributeError):
            self.reply(400, {"error": "Некорректный запрос"})

if __name__ == "__main__":
    print("Chess: http://localhost:8000", flush=True)
    ThreadingHTTPServer(("0.0.0.0", int(os.environ.get("PORT", "8000"))), Handler).serve_forever()



"""FoodBridge message writer: Vercel serverless function (Python).

POST /api/message with JSON {kind, placeName, items, note, name}.
kind is one of help, thanks, offer. When GEMINI_API_KEY is set in the
server environment, the draft is written by Gemini
(gemini-3.5-flash-lite) through the OpenAI-compatible endpoint and
returned with source "live". Without a key the function answers 501
so the client falls back to its on-device demo writer, which is
labelled DEMO. The key is read from the environment only and is
never returned, logged or stored.
"""
import json
import os
import urllib.request
from http.server import BaseHTTPRequestHandler

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
MODEL = "gemini-3.5-flash-lite"
KINDS = ("help", "thanks", "offer")


def demo_message(kind, place_name, items, note, name):
    """Rule based fallback body, mirroring lib/demoMessage.ts."""
    place = (place_name or "").strip() or "the community pantry"
    item_line = ", ".join([i.strip() for i in (items or []) if i and i.strip()])
    note = (note or "").strip()
    name = (name or "").strip()
    sign = "\n\nWith thanks,\n" + name if name else ""
    extra = "\n\n" + note if note else ""
    if kind == "thanks":
        return (
            "Hello " + place + " team,\n\nThank you for the warm welcome and the food parcel "
            "this week. It made a real difference to our table, and nobody made us feel small "
            "for asking. That kindness stays with a person." + extra + sign,
            ["Send it soon, while the visit is fresh in mind."],
        )
    if kind == "offer":
        middle = " including " + item_line if item_line else ""
        return (
            "Hello " + place + " team,\n\nI would like to donate a bag of groceries" + middle +
            ". Could you tell me the best time to drop it off, and whether anything else is more "
            "needed right now?" + extra + sign,
            ["Check the use by dates before you pack the bag."],
        )
    return (
        "Hello " + place + " team,\n\nI am writing to ask whether I could collect a food "
        "parcel this week. Things are tight at the moment and a parcel would help us get "
        "through to payday. Please let me know what I should bring, and whether I need a "
        "referral or can simply come along." + extra +
        "\n\nThank you for running a place where asking feels safe." + sign,
        ["Asking for food help is ordinary, pantries exist for exactly this."],
    )


def live_message(kind, place_name, items, note, name, api_key):
    prompt = (
        "Write a short, kind and dignified message of kind '" + kind + "' for a community "
        "food place called '" + (place_name or "the community pantry") + "'. Items involved: "
        + (", ".join(items or []) or "none specified") + ". Extra note from the writer: "
        + (note or "none") + ". Sign with the name '" + (name or "") + "' only if a name is "
        "given. Keep it warm, plain and under 140 words. Return only the message text."
    )
    payload = json.dumps({
        "model": MODEL,
        "messages": [
            {"role": "system", "content": "You write kind, dignified community food messages. Never shame the reader. Never invent addresses, hours or phone numbers."},
            {"role": "user", "content": prompt},
        ],
    }).encode("utf-8")
    req = urllib.request.Request(GEMINI_URL, data=payload, method="POST", headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer " + api_key,
    })
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data["choices"][0]["message"]["content"].strip()


class handler(BaseHTTPRequestHandler):
    def _send(self, code, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self._send(405, {"error": "Method not allowed. Use POST."})

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        raw = self.rfile.read(length) if length > 0 else b""
        try:
            body = json.loads(raw.decode("utf-8")) if raw else {}
        except (ValueError, UnicodeDecodeError):
            self._send(400, {"error": "Request body must be valid JSON."})
            return
        if not isinstance(body, dict):
            self._send(400, {"error": "Request body must be a JSON object."})
            return
        kind = str(body.get("kind") or "").strip().lower()
        if kind not in KINDS:
            self._send(400, {"error": "kind must be one of: help, thanks, offer."})
            return
        place_name = str(body.get("placeName") or "")
        items = body.get("items") or []
        if not isinstance(items, list):
            self._send(400, {"error": "items must be a list."})
            return
        items = [str(i) for i in items][:12]
        note = str(body.get("note") or "")[:600]
        name = str(body.get("name") or "")[:80]
        api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        if not api_key:
            self._send(501, {"error": "Live AI is not configured on the server. The app uses its on-device demo writer instead.", "source": "demo"})
            return
        try:
            text = live_message(kind, place_name, items, note, name, api_key)
        except Exception:
            text, tips = demo_message(kind, place_name, items, note, name)
            self._send(200, {"message": text, "tips": tips, "source": "demo"})
            return
        if not text:
            text, tips = demo_message(kind, place_name, items, note, name)
            self._send(200, {"message": text, "tips": tips, "source": "demo"})
            return
        self._send(200, {"message": text, "tips": [], "source": "live"})

    def log_message(self, *args):
        pass

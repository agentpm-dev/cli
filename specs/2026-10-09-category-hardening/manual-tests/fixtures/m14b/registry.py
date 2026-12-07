"""Local-only synthetic Card catalog using real API routing and public-read limits.

No database or external services. The fixture replaces the Card service's data
read, not the public route or limiter. Its clock/control routes are test-only.
Run with the API checkout on PYTHONPATH and its existing virtual environment.
"""

import json
import logging
import time
from dataclasses import replace
from pathlib import Path
from unittest.mock import patch

from app.rate_limit import public_read, user_or_ip
from app.tools.application.public_card import PublicCardService
from app.tools.tool_routes import create_tool_routes
from flask import Blueprint, Flask, request
from flask_caching import Cache
from flask_limiter import Limiter

FIXTURE = json.loads(
    (
        Path(__file__).resolve().parents[6]
        / "agentpm-api/tests/fixtures/public-card.json"
    ).read_text(encoding="utf-8")
)
KINDS = ["agent", "tool", "skill", "knowledge", "memory", "profile", "loop", "template"]


def main():
    """Serve an isolated catalog and a controllable limiter clock on loopback."""
    app = Flask(__name__)
    app.config.update(
        RATELIMIT_HEADERS_ENABLED=True,
        RATELIMIT_DEFAULT="10000/hour",
        CACHE_TYPE="SimpleCache",
    )
    app.cache = Cache(app)
    limiter = Limiter(
        key_func=user_or_ip,
        default_limits=["10000/hour"],
        storage_uri="memory://",
        strategy="sliding-window-counter",
    )
    limiter.init_app(app)
    offset = [0]
    wall_time = time.time
    calls = {"card": 0, "other": 0}

    def card(_self, package_id, version):
        calls["card"] += 1
        value = int(package_id) & ((1 << 48) - 1)
        if value == 999 or not 1 <= value <= 80 or version not in ("1.0.0", "latest"):
            return None
        kind = KINDS[(value - 1) % len(KINDS)]
        name = f"catalog-{value}"
        payload = {
            **FIXTURE,
            "package_id": str(package_id),
            "name": name,
            "kind": kind,
            "package_slug": f"@fixture/{name}",
            "manifest": {"kind": kind, "name": name, "version": "1.0.0"},
        }
        return json.dumps(payload)

    @app.get("/fixture/reset")
    def reset():
        limiter.reset()
        calls.update(card=0, other=0)
        offset[0] += 120
        return {"status": "reset"}

    @app.get("/fixture/advance")
    def advance():
        offset[0] += min(180, max(1, int(request.args.get("seconds", "65"))))
        return {"status": "advanced"}

    @app.get("/fixture/stats")
    def stats():
        return {"calls": calls, "clock": wall_time() + offset[0]}

    # A representative second public-read surface shares the exact production scope.
    @app.get("/fixture/public-other")
    @replace(public_read, limiter=limiter)
    def other_read():
        calls["other"] += 1
        return {"status": "ok"}

    with (
        patch(
            "limits.storage.memory.time.time",
            side_effect=lambda: wall_time() + offset[0],
        ),
        patch(
            "app.tools.tool_routes.public_read", replace(public_read, limiter=limiter)
        ),
        patch.object(PublicCardService, "get_card", card),
    ):
        blueprint = Blueprint("m14b_cards", __name__, url_prefix="/tools")
        create_tool_routes(blueprint)
        app.register_blueprint(blueprint)
        logging.getLogger("werkzeug").setLevel(logging.ERROR)
        app.run(host="127.0.0.1", port=3311, threaded=True, use_reloader=False)


if __name__ == "__main__":
    main()

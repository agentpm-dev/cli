import hashlib
import json
import urllib.request
import urllib.parse
from datetime import datetime, timezone
from pathlib import Path

out = Path(
    "/Users/zackhine/projects/agentpm-project/agentpm/specs/2026-10-09-category-hardening/assets/m17c-batch9-d"
)
queries = {
    "agent-health": "/tools/3199cd1c-dfe1-4f08-92a9-fdebef838c86/0.1.11/health",
    "tool-health": "/tools/b36a9384-ed1b-4379-80ce-736f520dcd5c/0.1.11/health",
    "search": "/search?"
    + urllib.parse.urlencode(
        {"type": "tools", "q": "json-transform", "sort": "Relevance", "limit": 2}
    ),
    "keys": "/v1/registry/signing-keys",
}
for label, relative in queries.items():
    url = "https://api.agentpackagemanager.com" + relative
    try:
        with urllib.request.urlopen(
            urllib.request.Request(
                url,
                headers={
                    "Accept": "application/json",
                    "User-Agent": "AgentPM-docs-contract-check",
                },
            ),
            timeout=20,
        ) as response:
            raw = response.read()
            value = json.loads(raw)
            (out / f"public-{label}.json").write_text(
                json.dumps(value, indent=2) + "\n"
            )
            receipt = {
                "url": url,
                "observed_at": datetime.now(timezone.utc).isoformat(),
                "status": response.status,
                "cache_control": response.headers.get("Cache-Control"),
                "body_sha256": hashlib.sha256(raw).hexdigest(),
                "body_file": f"public-{label}.json",
                "authenticated": False,
                "method": "GET",
            }
    except Exception as error:
        receipt = {"url": url, "error": str(error), "method": "GET"}
    (out / f"public-{label}-receipt.json").write_text(
        json.dumps(receipt, indent=2) + "\n"
    )
    print(label, receipt.get("status", receipt.get("error")))

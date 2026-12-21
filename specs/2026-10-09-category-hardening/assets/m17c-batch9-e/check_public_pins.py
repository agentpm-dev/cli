"""Read-only existence checks for real publisher pins in the compiled edition."""

import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / "agentpm-api"))
from app.docs.edition_compiler import compile_edition  # noqa: E402


def read_json(url):
    """Read a public HTTPS endpoint without authentication."""
    with urlopen(url, timeout=30) as response:
        assert response.status == 200
        return json.load(response)


def main():
    """No credentials, installs, provider requests or Registry writes."""
    snapshot = compile_edition(ROOT / "agentpm-api/docs/v0.2")
    pins = {}
    for page in snapshot["pages"]:
        for match in re.finditer(
            r"(@zack/[a-z0-9-]+)@([\^~]?\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?)",
            page["markdown"],
        ):
            pins.setdefault((match[1], match[2]), set()).add(page["slug"])
    receipts = []
    identifiers = {}
    for (handle, version), pages in sorted(pins.items()):
        if handle not in identifiers:
            query = urlencode(
                {
                    "q": handle.split("/")[1],
                    "type": "all",
                    "sort": "Relevance",
                    "limit": 100,
                }
            )
            data = read_json("https://api.agentpackagemanager.com/search?" + query)
            packages = [
                item[item["itemType"]]
                for item in data["results"]
                if item["itemType"] != "namespace"
            ]
            candidates = [
                package for package in packages if package.get("tool_slug") == handle
            ]
            assert len(candidates) == 1, (handle, candidates)
            identifiers[handle] = candidates[0]
        selected = identifiers[handle]
        ranged = version.startswith(("^", "~"))
        concrete = selected["latest_version"] if ranged else version
        if ranged:
            subprocess.run(
                [
                    "node",
                    "-e",
                    "process.exit(require('semver').satisfies(process.argv[1],process.argv[2])?0:1)",
                    concrete,
                    version,
                ],
                cwd=ROOT / "agentpm-web",
                check=True,
            )
        url = f'https://api.agentpackagemanager.com/tools/{selected["tool_id"]}/{concrete}/health'
        health = read_json(url)
        assert health["name"] == handle and health["version"] == concrete, (
            handle,
            concrete,
            health.get("name"),
            health.get("version"),
        )
        receipts.append(
            {
                "requested": f"{handle}@{version}",
                "observed_release": f"{handle}@{concrete}",
                "kind": health["kind"],
                "package_id": selected["tool_id"],
                "url": url,
                "status": 200,
                "pages": sorted(pages),
                "scope": "Anonymous selected-release existence and identity; no install, new runtime/security result or guarantee of future availability.",
            }
        )
    (HERE / "public-pin-receipts.json").write_text(
        json.dumps(
            {
                "checked_at": datetime.now(timezone.utc).isoformat(),
                "edition_digest": snapshot["digest"],
                "pins": receipts,
            },
            indent=2,
        )
        + "\n"
    )
    print(
        f"Verified {len(receipts)} real publisher pin/range references through anonymous exact-release reads."
    )


if __name__ == "__main__":
    main()

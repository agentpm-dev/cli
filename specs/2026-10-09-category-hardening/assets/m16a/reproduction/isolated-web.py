import hashlib, json, os, shutil, subprocess, tempfile, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from dotenv import dotenv_values
import frontmatter

w = Path("/Users/zackhine/projects/agentpm-project")
web = w / "agentpm-web"
out = w / "agentpm/specs/2026-10-09-category-hardening/assets/m16a"
snapshot = Path(tempfile.mkdtemp(prefix="m16a-web-"))
files = subprocess.check_output(
    ["git", "ls-files", "--cached", "--others", "--exclude-standard"],
    cwd=web,
    text=True,
).splitlines()
for rel in set(files):
    source = web / rel
    if source.is_file() and not source.is_symlink():
        target = snapshot / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
(snapshot / "node_modules").symlink_to(web / "node_modules", target_is_directory=True)
mode = Path("/private/tmp/m16a-browser-mode.json")
mode.write_text('"available"\n')
starter = json.loads((web / "src/test-fixtures/m15b/first-run-agent.json").read_text())
template = json.loads(
    (web / "src/test-fixtures/m16a/first-run-template.json").read_text()
)
featured = json.loads((web / "src/test-fixtures/m11a/featured-agent.json").read_text())
card = json.loads((web / "src/test-fixtures/m11b/public-card.json").read_text())
catalog = json.loads((web / "src/test-fixtures/m12a-landing.json").read_text())
docs = {
    name: frontmatter.load(w / f"agentpm-api/docs/v0.1/getting-started/{name}.mdx")
    for name in ["try-an-agent", "build-an-agent", "start-from-a-template"]
}
requests = []


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        path = self.path.split("?")[0]
        requests.append(path)
        status = 200
        state = json.loads(mode.read_text())
        if path == "/stats/first-run-template":
            value = json.loads(json.dumps(template))
            if state == "empty":
                value = {
                    "placement": "first_run_template",
                    "template": None,
                    "guide": None,
                    "run_command": None,
                }
            if state == "long":
                value["template"][
                    "package_slug"
                ] = "@very-long-namespace/an-extremely-long-package-name-for-mobile-wrapping"
            if state == "other":
                t = value["template"]
                t.update(
                    package_id="55555555-5555-4555-8555-555555555555",
                    package_slug="@other/starter",
                    name="starter",
                    version="2.0.0",
                )
                t["manifest"].update(name="starter", version="2.0.0")
                value["guide"]["destination"] = "other-project"
                value["guide"]["variables"]["project_name"] = "other-project"
        elif path == "/stats/first-run-agent":
            value = json.loads(json.dumps(starter))
            if state == "long":
                value["agent"][
                    "package_slug"
                ] = "@very-long-namespace/an-extremely-long-package-name-for-mobile-wrapping"
        elif path == "/stats/featured-agent":
            value = featured
        elif path == "/stats/landing-packages":
            value = catalog
        elif path.endswith("/card"):
            value = card
        elif path == "/search":
            value = {"results": [], "total": 0}
        elif path.startswith("/docs/versions/") and path.split("/")[-1] in docs:
            slug = path.split("/")[-1]
            post = frontmatter.load(
                w / f"agentpm-api/docs/v0.1/getting-started/{slug}.mdx"
            )
            value = {
                "version": "v0.1",
                "slug": "getting-started/" + slug,
                "headings": [{"text": post["title"], "level": 1}],
                "mdx": post.content,
                "meta": {
                    k: post[k] for k in ["title", "section", "order", "description"]
                },
            }
            value["meta"]["sha256"] = hashlib.sha256(post.content.encode()).hexdigest()
        elif path == "/docs/versions":
            value = {
                "versions": [
                    {
                        "name": "v0.1",
                        "label": "v0.1",
                        "isLatest": True,
                        "isVisible": True,
                        "isAlias": False,
                    }
                ]
            }
        elif path.endswith("/sidebar"):
            value = {
                "version": "v0.1",
                "sidebar": [
                    {
                        "section": "Guides",
                        "pages": [
                            {
                                "slug": "getting-started/" + slug,
                                "title": post["title"],
                                "order": post["order"],
                            }
                            for slug, post in docs.items()
                        ],
                    }
                ],
            }
        else:
            status = 404
            value = {}
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
env = {
    **os.environ,
    **{k: v for k, v in dotenv_values(web / ".env.local").items() if v is not None},
    "API_BASE_URL": "http://127.0.0.1:" + str(server.server_address[1]),
    "NEXT_TELEMETRY_DISABLED": "1",
    "NODE_ENV": "production",
    "__NEXT_PRIVATE_ORIGIN": "http://127.0.0.1:4328",
}
record = {
    "snapshot": str(snapshot),
    "fixture_api_port": server.server_address[1],
    "browser_port": 4328,
    "scope": "Actual production Next routes backed by local fixtures; real model/CLI evidence is separate.",
}
(out / "isolated-web.json").write_text(json.dumps(record, indent=2) + "\n")
try:
    with (out / "production-build.log").open("w") as log:
        r = subprocess.run(
            ["pnpm", "build"],
            cwd=snapshot,
            env=env,
            stdout=log,
            stderr=subprocess.STDOUT,
            timeout=360,
        )
    record["build_exit_code"] = r.returncode
    (out / "isolated-web.json").write_text(json.dumps(record, indent=2) + "\n")
    print("M16A isolated build:", r.returncode, flush=True)
    if r.returncode:
        raise RuntimeError("See production-build.log")
    with (out / "browser-server.log").open("w") as log:
        child = subprocess.Popen(
            [
                "node",
                "node_modules/next/dist/bin/next",
                "start",
                "-p",
                "4328",
                "-H",
                "::",
            ],
            cwd=snapshot,
            env=env,
            stdout=log,
            stderr=subprocess.STDOUT,
        )
        try:
            child.wait()
        finally:
            child.terminate()
finally:
    (out / "browser-api-requests.json").write_text(
        json.dumps(requests, indent=2) + "\n"
    )
    server.shutdown()
    server.server_close()

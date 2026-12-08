# Local M14B image-crawl fixture

Uses real Flask Card routing/public-read policy and real Next image rendering,
with synthetic public DTOs and isolated memory limiter storage. No database,
production requests or publication. Control routes exist only in this helper.

Start from `agentpm-api` using its installed environment:

```sh
PYTHONPATH=. INTERNAL_CALL_KEY=m14b-local-fixture REGISTRY_PRIVATE_KEY_B64=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= .venv/bin/python ../agentpm/specs/2026-10-09-category-hardening/manual-tests/fixtures/m14b/registry.py
```

The all-zero key is synthetic test material needed by existing imports, not a
production key. Start a separately built web copy from its own directory:

```sh
API_BASE_URL=http://127.0.0.1:3311 INTERNAL_KEY=m14b-local-fixture __NEXT_PRIVATE_ORIGIN=http://localhost:3306 node node_modules/next/dist/bin/next start -p 3306 -H localhost
```

From `agentpm-web`, run:

```sh
node scripts/check-image-crawl.mjs ../agentpm/specs/2026-10-09-category-hardening/assets/m14b/crawl-final http://localhost:3306 http://127.0.0.1:3311
```

For a completely cold cache, restart only the temporary web server before the
probe. Subsequent runs retain pixels until normal TTL/LRU eviction; each request
records cache disposition. The fixture resets the isolated limiter between phases
and advances its clock for recovery; Node render latency remains wall time. It
uses a single controlled client identity and checks the same production shared
policy as competing reads. It does not emulate production storage/network capacity.

The browser harness uses a separate web server on 3305 against the real local API,
plus externally installed Playwright (not an app dependency). Its package inputs
are the recorded public local catalog selection. It blocks writes, including auth
bootstrap, and reports that limitation instead of asserting live authentication.
Stop only these temporary servers when finished; leave the owner's 3000/5000
processes alone.

import { readFileSync, writeFileSync } from "node:fs";
const input = JSON.parse(readFileSync(process.argv[2], "utf8"));
const checks = [];
for (const c of input.cases) {
  const e = c.evidence;
  if (!e || !Array.isArray(e.frames)) continue;
  const back = c.name.startsWith("repeated exact release Back");
  const frames = e.frames.filter(
    (f) => f.ready && (back ? !f.url.includes("?") : f.url.includes("cursor=")),
  );
  const field = back ? "y" : "results",
    target = back ? e.before.y : e.after.results;
  const delta = frames.length
    ? Math.max(...frames.map((f) => Math.abs(f[field] - target)))
    : null;
  checks.push({
    engine: c.engine,
    case: c.name,
    ready_frames: frames.length,
    max_delta_px: delta,
    pass: frames.length > 0 && delta < 3,
  });
}
const report = {
  status:
    checks.length === Number(process.argv[4] ?? 33) &&
    checks.every((c) => c.pass)
      ? "pass"
      : "failed",
  scored_cases: checks.length,
  checks,
  scope:
    "First destination-ready and every later captured ready frame; canonical query plus aria readiness. Pending/old-content frames remain in the raw report. Not native swipe/bfcache acceptance.",
};
writeFileSync(process.argv[3], JSON.stringify(report, null, 2) + "\n");
console.log(report.status, checks.length, "cases");
process.exitCode = report.status === "pass" ? 0 : 1;

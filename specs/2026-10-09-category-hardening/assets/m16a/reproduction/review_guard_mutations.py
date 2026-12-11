"""Exercise review mutations in an isolated source copy; never edit delivered code."""
import ast
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

root = Path("/Users/zackhine/projects/agentpm-project")
api = root / "agentpm-api"
out = root / "agentpm/specs/2026-10-09-category-hardening/assets/m16a"
source = api / "app/stats/application/first_run_template.py"
original = source.read_text()
shadow = Path(tempfile.mkdtemp(prefix="m16a-review-mutations-"))
shutil.copytree(
    api / "app", shadow / "app", ignore=shutil.ignore_patterns("__pycache__", "*.pyc")
)
(shadow / "config").symlink_to(api / "config", target_is_directory=True)
target = shadow / "app/stats/application/first_run_template.py"
mutations = [
    (
        "truthy_local_override",
        'current_app.config.get("FIRST_RUN_TEMPLATE_LOCAL_OVERRIDE") is True',
        'bool(current_app.config.get("FIRST_RUN_TEMPLATE_LOCAL_OVERRIDE"))',
        "test_truthy_string_cannot_enable_local_override",
    ),
    (
        "undeclared_recipe_variable",
        'raise ValueError("Recipe has undeclared variables")',
        "pass",
        "test_unused_undeclared_recipe_variable_is_rejected",
    ),
    (
        "missing_required_recipe_variable",
        '        if value is None and item.get("required"):\n            raise ValueError("Recipe omits required variable")\n',
        "",
        "test_unused_required_variable_without_value_or_default_is_rejected",
    ),
]
env = {
    **os.environ,
    "REGISTRY_PRIVATE_KEY_B64": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",
    "PYTHONPATH": str(shadow) + ":" + str(api) + ":" + str(api / "tests"),
    "PYTHONDONTWRITEBYTECODE": "1",
}
rows = []
try:
    for name, before, after, expected_test in mutations:
        assert original.count(before) == 1, name
        changed = original.replace(before, after)
        ast.parse(changed)
        target.write_text(changed)
        # Preload the selected module and verify its origin before pytest can
        # alter import paths. Each mutation runs in a fresh Python process.
        runner = (
            "from pathlib import Path; "
            "from app.stats.application import first_run_template as subject; "
            f"assert Path(subject.__file__).resolve() == Path({str(target)!r}).resolve(); "
            "import pytest; "
            f'raise SystemExit(pytest.main(["-q", {str(api / "tests/test_first_run_template.py")!r}]))'
        )
        result = subprocess.run(
            [str(api / ".venv/bin/python"), "-c", runner],
            cwd=shadow,
            env=env,
            text=True,
            capture_output=True,
            timeout=120,
        )
        log = result.stdout + result.stderr
        (out / ("review-mutation-" + name + ".log")).write_text(log)
        killed = result.returncode == 1 and any(
            line.startswith(("FAILED ", "SUBFAILED(")) and expected_test in line
            for line in log.splitlines()
        )
        rows.append(
            {
                "mutation": name,
                "applied": target.read_text() == changed,
                "mutated_source_sha256": hashlib.sha256(changed.encode()).hexdigest(),
                "exit_code": result.returncode,
                "killed_by_named_regression": killed,
                "regression": expected_test,
            }
        )
        print(name + ": " + ("killed" if killed else "unexpected result"), flush=True)
        assert killed, name + ": see saved mutation log"
finally:
    assert source.read_text() == original, "Delivered source must remain untouched"
    (out / "review-guard-mutations.json").write_text(
        json.dumps(
            {
                "status": "pass"
                if len(rows) == 3
                and all(row["killed_by_named_regression"] for row in rows)
                else "failed",
                "scope": "Isolated temporary app copy; delivered production source is never mutated.",
                "production_source_sha256": hashlib.sha256(
                    original.encode()
                ).hexdigest(),
                "delivered_source_unchanged": True,
                "mutations": rows,
            },
            indent=2,
        )
        + "\n"
    )

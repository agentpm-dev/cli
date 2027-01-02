"""Replay M2B's actual SDK walkthrough separately from owner results."""

import copy
import importlib.util
from pathlib import Path
import re
import shlex
import shutil
import subprocess
import unittest
import uuid

REPO = Path(__file__).resolve().parents[1]
FIXTURES = REPO / "specs/2026-12-24-proof-and-flagship/manual-tests/fixtures/m2b"
SPEC = importlib.util.spec_from_file_location("m2b_manual", FIXTURES / "fixture.py")
fixture = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(fixture)


class SdkManualTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.root = fixture.BASE / ("builder-" + uuid.uuid4().hex)
        cls.shell = shutil.which("zsh") or shutil.which("bash")
        cls.passed = False
        cls.failed = False
        fixture.prepare(
            cls.root,
            REPO / "target/debug/agentpm",
            REPO / "target/apds-1-1-candidate/debug/agentpm",
            REPO.parent / "agentpm-sdk-python/.venv/bin/python",
            actor="builder",
        )

    @classmethod
    def tearDownClass(cls):
        if cls.passed and not cls.failed:
            assert cls.root.parent == fixture.BASE and cls.root.name.startswith(
                "builder-"
            )
            shutil.rmtree(cls.root)
        else:
            print("Failed builder replay retained at", cls.root)

    def tearDown(self):
        result = self._outcome.result
        if any(test is self for test, _ in result.errors + result.failures):
            type(self).failed = True

    def test_a_replay_all_documented_sdk_commands(self):
        session = fixture.read(self.root / "session.json")
        self.assertEqual(session["agent_runs_started"], 0)
        self.assertFalse(list((self.root / "cases").rglob("tool-invocations.jsonl")))
        self.assertFalse((self.root / "evidence").exists())
        labels = []
        for block in re.findall(
            r"```bash\n(.*?)\n```", fixture.GUIDE.read_text(), re.S
        ):
            for line in block.splitlines():
                if not re.match(r"m2b_(node|python) ", line):
                    continue
                language, case = line.split()
                result = subprocess.run(
                    [
                        self.shell,
                        "-c",
                        f"source {shlex.quote(str(self.root / 'paths.sh'))}\n{line}",
                    ],
                    text=True,
                    capture_output=True,
                    timeout=60,
                )
                self.assertEqual(
                    result.returncode, 0, line + "\n" + result.stdout + result.stderr
                )
                labels.append(language.removeprefix("m2b_") + "-" + case)
        self.assertEqual(len(labels), 16)
        self.assertEqual(set(labels), set(session["expected_checks"]))
        # Independent oracles for actual subprocess outputs, not generated model prose.
        for language in ["node", "python"]:
            for case, expected in {
                "phases": [("inspect", "1.0.0"), ("build", "2.0.0")],
                "candidate": [("inspect", "1.0.0"), ("inspect", "2.0.0")],
                "callable": [
                    ("external-consumer", "1.0.0"),
                    ("external-consumer", "2.0.0"),
                ],
            }.items():
                rows = fixture.rows(
                    self.root / "cases" / language / case / "tool-invocations.jsonl"
                )
                self.assertEqual([(r["phase"], r["version"]) for r in rows], expected)
            for case in ["inspect", "lookup", "ambiguous", "unavailable", "reader"]:
                self.assertFalse(
                    (
                        self.root / "cases" / language / case / "tool-invocations.jsonl"
                    ).exists()
                )
        audit = fixture.audit(self.root)
        self.assertEqual(audit["checks_verified"], 16)
        self.assertEqual(audit["actor"], "builder")
        self.assertFalse(audit["owner_acceptance_inferred"])

    def test_b_prepared_program_and_binary_drift_are_rejected(self):
        for path in [
            self.root / "consumer.py",
            Path(fixture.read(self.root / "session.json")["cli"]),
        ]:
            before = path.read_bytes()
            try:
                path.write_bytes(before + b"\n")
                with self.assertRaisesRegex(RuntimeError, "input/binary changed"):
                    fixture.guard(self.root)
            finally:
                path.write_bytes(before)

    def test_c_saved_witness_and_result_tampering_are_rejected(self):
        for path in [
            self.root / "cases/node/phases/tool-invocations.jsonl",
            self.root / "evidence/python-ambiguous.summary.json",
        ]:
            before = path.read_bytes()
            try:
                path.write_bytes(before + b"\n")
                with self.assertRaisesRegex(RuntimeError, "result/witness changed"):
                    fixture.audit(self.root)
            finally:
                path.write_bytes(before)

    def test_d_unrelated_errors_cannot_pass_negative_checks(self):
        saved = fixture.read(self.root / "evidence/node-ambiguous.summary.json")
        result = copy.deepcopy(saved)
        result["preflight"]["diagnostics"] = [{"code": "provider_unavailable"}]
        with self.assertRaisesRegex(RuntimeError, "expected diagnostic"):
            fixture.check_result(self.root, "node", "ambiguous", result)
        result = copy.deepcopy(saved)
        result["model_calls"] = 1
        with self.assertRaisesRegex(RuntimeError, "Blocked case executed"):
            fixture.check_result(self.root, "node", "ambiguous", result)

    def test_e_owner_runs_and_existing_results_are_never_overwritten(self):
        before = (self.root / "session.json").read_bytes()
        with self.assertRaisesRegex(RuntimeError, "never overwritten"):
            fixture.prepare(
                self.root,
                REPO / "target/debug/agentpm",
                REPO / "target/apds-1-1-candidate/debug/agentpm",
                REPO.parent / "agentpm-sdk-python/.venv/bin/python",
            )
        with self.assertRaisesRegex(RuntimeError, "Attempt already exists"):
            fixture.run(self.root, "node", "phases")
        self.assertEqual((self.root / "session.json").read_bytes(), before)

    def test_f_shell_syntax_and_repeat_read_only_audit(self):
        for block in re.findall(
            r"```bash\n(.*?)\n```", fixture.GUIDE.read_text(), re.S
        ):
            subprocess.run([self.shell, "-n"], input=block, text=True, check=True)
        subprocess.run([self.shell, "-n", str(self.root / "paths.sh")], check=True)
        audit = self.root / "evidence/audit.json"
        before = audit.read_bytes()
        fixture.audit(self.root)
        self.assertEqual(audit.read_bytes(), before)
        type(self).passed = True


if __name__ == "__main__":
    unittest.main()

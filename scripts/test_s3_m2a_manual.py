"""Replay the M2A walkthrough in a separate builder run; never accept for Zack."""

import importlib.util
from pathlib import Path
import re
import shlex
import shutil
import subprocess
import sys
import unittest
import uuid

REPO = Path(__file__).resolve().parents[1]
FIXTURES = REPO / "specs/2026-12-24-proof-and-flagship/manual-tests/fixtures/m2a"
GUIDE = FIXTURES.parents[1] / "M2A_MANUAL_TESTS.md"
SPEC = importlib.util.spec_from_file_location("s3_m2a_fixture", FIXTURES / "fixture.py")
fixture = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(fixture)


class ManualWalkthroughTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.root = fixture.BASE / ("builder-" + uuid.uuid4().hex)
        cls.replayed = False
        cls.shell = shutil.which("zsh") or shutil.which("bash")
        result = subprocess.run(
            [
                sys.executable,
                "-B",
                str(FIXTURES / "fixture.py"),
                "prepare",
                str(cls.root),
                "--cli",
                str(REPO / "target/debug/agentpm"),
                "--candidate",
                str(REPO / "target/apds-1-1-candidate/debug/agentpm"),
                "--actor",
                "builder",
            ],
            text=True,
            capture_output=True,
            timeout=60,
        )
        if result.returncode:
            raise RuntimeError("Preparation failed:\n" + result.stdout + result.stderr)

    def run_shell(self, cwd, command):
        script = f"source {shlex.quote(str(self.root / 'paths.sh'))}\ncd {shlex.quote(str(cwd))}\n{command}\n"
        result = subprocess.run(
            [self.shell, "-c", script], text=True, capture_output=True, timeout=60
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    @classmethod
    def tearDownClass(cls):
        if cls.replayed:
            # Only this UUID's builder run is disposable. Never sweep owner runs.
            assert cls.root.parent == fixture.BASE and cls.root.name.startswith(
                "builder-"
            )
            shutil.rmtree(cls.root)
        else:
            print("Failed builder replay retained at " + str(cls.root))

    def test_a_actual_walkthrough_commands(self):
        preparation = fixture.read(self.root / "evidence/preparation.json")
        self.assertEqual(preparation["agent_runs_started"], 0)
        self.assertFalse(list((self.root / "cases").glob("*/model-requests.jsonl")))
        self.assertEqual(
            {c["command"][3] for c in preparation["commands"]}, {"init", "lint"}
        )
        current, labels = self.root, []
        for block in re.findall(r"```bash\n(.*?)\n```", GUIDE.read_text(), re.S):
            for line in block.splitlines():
                if line.startswith('cd "$M2A_ROOT'):
                    current = Path(
                        shlex.split(line.replace("$M2A_ROOT", str(self.root)))[1]
                    )
                if not line.startswith("m2a_expect "):
                    continue
                tokens = shlex.split(line.replace("$M2A_ROOT", str(self.root)))
                label = tokens[1]
                self.run_shell(current, line)
                labels.append(label)
        self.assertEqual(len(labels), 16)
        self.assertEqual(set(labels), set(fixture.specifications(self.root)))
        # Independent expectations for the real subprocess witnesses, not model prose.
        expected = {
            "legacy-phases": {("inspect", "1.0.0"), ("build", "2.0.0")},
            "candidate-phases": {("inspect", "1.0.0"), ("build", "2.0.0")},
            "candidate-inherited": {("inspect", "1.0.0"), ("inspect", "2.0.0")},
            "candidate-additive": {
                ("inspect", "1.0.0"),
                ("build", "1.0.0"),
                ("build", "2.0.0"),
            },
            "candidate-bare": {("inspect", "1.0.0"), ("build", "2.0.0")},
        }
        for case, calls in expected.items():
            witness = fixture.rows(
                self.root / "cases" / case / "tool-invocations.jsonl"
            )
            self.assertEqual(len(witness), len(calls))
            self.assertEqual({(r["phase"], r["version"]) for r in witness}, calls)
        for case in [
            "hidden",
            "ambiguous",
            "undeclared",
            "old-selector",
            "legacy-together",
            "additive",
            "candidate-partial-pin",
        ]:
            self.assertFalse(
                (self.root / "cases" / case / "tool-invocations.jsonl").exists()
            )
        self.run_shell(self.root, "m2a_fixture audit")
        audit = fixture.read(self.root / "evidence/audit.json")
        self.assertEqual(audit["actor"], "builder")
        self.assertFalse(audit["owner_acceptance_inferred"])
        type(self).replayed = True

    def test_b_reject_changed_input_and_witness(self):
        source = self.root / "cases/legacy-phases/agent.json"
        before = source.read_bytes()
        try:
            source.write_bytes(before + b"\n")
            with self.assertRaisesRegex(RuntimeError, "inputs/binaries changed"):
                fixture.guard(self.root)
        finally:
            source.write_bytes(before)
        witness = self.root / "cases/legacy-phases/tool-invocations.jsonl"
        before = witness.read_bytes()
        try:
            witness.write_bytes(before + b"{}\n")
            with self.assertRaisesRegex(RuntimeError, "witness changed"):
                fixture.audit(self.root)
        finally:
            witness.write_bytes(before)

    def test_c_unrelated_error_cannot_pass_a_negative(self):
        spec = fixture.specifications(self.root)["ambiguous-block"]
        with self.assertRaisesRegex(RuntimeError, "binding-membership diagnostic"):
            fixture.check_output(
                self.root, spec, "ambiguous-block", "", "unrelated provider outage"
            )

    def test_d_never_overwrite_existing_results(self):
        before = (self.root / "session.json").read_bytes()
        with self.assertRaisesRegex(RuntimeError, "never overwritten"):
            fixture.prepare(
                self.root,
                REPO / "target/debug/agentpm",
                REPO / "target/apds-1-1-candidate/debug/agentpm",
            )
        self.assertEqual((self.root / "session.json").read_bytes(), before)

    def test_e_documented_shell_syntax(self):
        shell = shutil.which("zsh") or shutil.which("bash")
        self.assertIsNotNone(shell)
        for block in re.findall(r"```bash\n(.*?)\n```", GUIDE.read_text(), re.S):
            subprocess.run([shell, "-n"], input=block, text=True, check=True)
        subprocess.run([shell, "-n", str(self.root / "paths.sh")], check=True)
        subprocess.run([shell, "-n", str(self.root / "runtime/shell.sh")], check=True)


if __name__ == "__main__":
    unittest.main()

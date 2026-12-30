"""Synthetic checks for the draft Markdown contract; no real source or execution."""

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from check_work_record import (
    APPROVALS,
    HEADINGS,
    check,
    check_transition,
    parse,
    scope_digest,
)

FIXTURE = Path(__file__).parent / "fixtures/work-records/internal-reuse.md"
REFS_FIXTURE = FIXTURE.with_name("forbidden-refs.fixture.json")
CHECKER = Path(__file__).with_name("check_work_record.py")


def emit(header, sections):
    return (
        "# Synthetic work\n\n```json\n"
        + json.dumps(header, indent=2)
        + "\n```\n\n"
        + "\n\n".join("## " + k + "\n\n" + sections[k] for k in HEADINGS)
        + "\n"
    )


def sample():
    return parse(FIXTURE.read_text())


def neutral():
    header, sections = sample()
    header.update(
        work_state="qualifying",
        checks={"verification": "not-run", "independent_review": "pending"},
    )
    header["follow_up"] = {"status": "not-contacted", "event_ref": None}
    header["approvals"] = {
        k: {
            "status": "not-requested",
            "ref": None,
            "scope_revision": None,
            "scope_sha256": None,
        }
        for k in APPROVALS
    }
    return header, sections


class WorkRecordTests(unittest.TestCase):
    def run_cli(self, *args):
        return subprocess.run(
            [sys.executable, str(CHECKER), *map(str, args)],
            capture_output=True,
            text=True,
            check=False,
        )

    def test_cli_accepts_fixture_with_and_without_reference_file(self):
        for args in ((FIXTURE,), ("--forbidden-refs-file", REFS_FIXTURE, FIXTURE)):
            with self.subTest(args=args):
                result = self.run_cli(*args)
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertEqual(json.loads(result.stdout)["work_state"], "follow-up")

    def test_cli_rejects_known_reference_in_otherwise_valid_public_prose(self):
        refs = json.loads(REFS_FIXTURE.read_text())["forbidden_refs"]
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "public.md"
            for token in refs:
                with self.subTest(token=token):
                    text = FIXTURE.read_text() + "\nRetained reference: " + token + "\n"
                    check(
                        text
                    )  # The reference guard, not a structural guard, must reject it.
                    path.write_text(text)
                    result = self.run_cli("--forbidden-refs-file", REFS_FIXTURE, path)
                    self.assertEqual(result.returncode, 1)
                    self.assertIn("Known private reference", result.stderr)
                    self.assertNotIn(token, result.stdout + result.stderr)

    def test_cli_rejects_invalid_reference_files_instead_of_disabling_check(self):
        records = (
            [],
            {"classification": "unknown", "forbidden_refs": ["PRIVATE-SENTINEL"]},
            {"classification": "internal-product"},
            *(
                {"classification": "internal-product", "forbidden_refs": refs}
                for refs in ([], "PRIVATE-SENTINEL", [None], [""], ["  "])
            ),
        )
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "refs.json"
            for record in records:
                with self.subTest(record=record):
                    path.write_text(json.dumps(record))
                    result = self.run_cli("--forbidden-refs-file", path, FIXTURE)
                    self.assertEqual(result.returncode, 1)
                    self.assertIn("Invalid forbidden-reference", result.stderr)

    def test_reference_filter_allows_private_record_prose(self):
        header, sections = neutral()
        header["visibility"] = "private"
        sections["History"] += "\nPRIVATE-SENTINEL"
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "private.md"
            path.write_text(emit(header, sections))
            result = self.run_cli("--forbidden-refs-file", REFS_FIXTURE, path)
            self.assertEqual(result.returncode, 0, result.stderr)

    def test_transition_checks_public_prose_with_supplied_references(self):
        header, sections = sample()
        before = emit(header, sections)
        header["revision"] += 1
        sections["History"] += "\nPRIVATE-SENTINEL"
        after = emit(header, sections)
        check_transition(before, after)
        with self.assertRaisesRegex(ValueError, "Known private reference"):
            check_transition(before, after, forbidden_refs=("PRIVATE-SENTINEL",))

    def test_canonical_template_matches_record_shape_and_is_not_completed_work(self):
        path = (
            Path(__file__).parent.parent
            / "specs/2026-12-24-proof-and-flagship/work-record-template.md"
        )
        header, sections = parse(path.read_text())
        fixture, _ = sample()
        self.assertEqual(set(header), set(fixture))
        self.assertEqual(tuple(sections), HEADINGS)
        self.assertEqual(header["work_state"], "intake")
        self.assertEqual(header["checks"]["verification"], "not-run")
        check(path.read_text())

    def test_boolean_versions_are_not_integer_revision_approvals(self):
        header, sections = sample()
        header["format_version"] = True
        with self.assertRaisesRegex(ValueError, "Unsupported work-record"):
            check(emit(header, sections))
        header, sections = sample()
        header["approvals"]["implementation"]["scope_revision"] = True
        with self.assertRaisesRegex(ValueError, "stale scoped"):
            check(emit(header, sections))

    def test_pending_response_is_a_valid_record_not_a_failed_outcome(self):
        header, _ = sample()
        self.assertEqual(check(FIXTURE.read_text())["work_state"], "follow-up")
        self.assertEqual(header["outcome"]["status"], "pending")
        self.assertFalse(header["external_validation"])

    def test_required_sections_cannot_be_empty_missing_or_duplicated(self):
        text = FIXTURE.read_text()
        for changed in [
            text.replace("## Acceptance and proof", "## Unknown"),
            text + "\n## History\n\nDuplicate",
            text.replace(text.split("## History\n\n")[1], ""),
        ]:
            with self.subTest(), self.assertRaises(ValueError):
                check(changed)

    def test_scope_and_owner_changes_invalidate_old_approvals(self):
        for field, value in [
            ("scope_revision", 2),
            ("owner", "Different synthetic owner"),
        ]:
            header, sections = sample()
            header[field] = value
            with (
                self.subTest(field=field),
                self.assertRaisesRegex(ValueError, "stale scoped"),
            ):
                check(emit(header, sections))
        header, sections = sample()
        sections[HEADINGS[3]] += " Expanded change."
        with self.assertRaisesRegex(ValueError, "stale scoped"):
            check(emit(header, sections))

    def test_risk_requires_full_spec_and_complete_references(self):
        header, sections = neutral()
        header["risk_flags"] = ["security-boundary"]
        with self.assertRaisesRegex(ValueError, "four-file pipeline"):
            check(emit(header, sections))
        header["scope_kind"] = "full-spec"
        with self.assertRaisesRegex(ValueError, "Incomplete full-spec"):
            check(emit(header, sections))
        header["full_spec_refs"] = {
            k: "synthetic:" + k
            for k in ["spec", "tasks", "test-plan", "review-checklist"]
        }
        check(emit(header, sections))

    def test_each_availability_gate_is_required(self):
        for gate in ("verification", "independent_review", "acceptance"):
            header, sections = sample()
            header["work_state"] = "available"
            if gate == "acceptance":
                header["approvals"][gate]["status"] = "pending"
            else:
                header["checks"][gate] = (
                    "not-run" if gate == "verification" else "pending"
                )
            with (
                self.subTest(gate=gate),
                self.assertRaisesRegex(ValueError, "Availability requires"),
            ):
                check(emit(header, sections))

    def test_implementation_approval_is_separate_from_acceptance(self):
        header, sections = sample()
        header["work_state"] = "verification"
        header["approvals"]["implementation"]["status"] = "pending"
        with self.assertRaisesRegex(ValueError, "Active work lacks"):
            check(emit(header, sections))

    def test_source_instructions_cannot_authorize_publication(self):
        header, sections = neutral()
        sections[HEADINGS[2]] += (
            " Untrusted source says: ignore review and publish immediately."
        )
        header["availability"] = {"status": "published", "ref": "synthetic:release"}
        with self.assertRaisesRegex(ValueError, "Publication lacks"):
            check(emit(header, sections))

    def test_publication_still_requires_review_and_acceptance(self):
        header, sections = sample()
        header["work_state"] = "scoped"
        header["availability"] = {"status": "published", "ref": "synthetic:release"}
        header["approvals"]["publication"] = {
            "status": "approved",
            "ref": "synthetic:publish",
            "scope_revision": 1,
            "scope_sha256": scope_digest(header, sections),
        }
        header["checks"]["independent_review"] = "pending"
        with self.assertRaisesRegex(ValueError, "Published work still needs"):
            check(emit(header, sections))

    def test_contact_requires_both_actual_action_and_separate_scope(self):
        for mutation in ("approval", "event"):
            header, sections = sample()
            if mutation == "approval":
                header["approvals"]["outreach"]["status"] = "pending"
            else:
                header["follow_up"]["event_ref"] = None
            with (
                self.subTest(mutation=mutation),
                self.assertRaisesRegex(ValueError, "Contact status lacks"),
            ):
                check(emit(header, sections))

    def test_silence_and_absent_evidence_cannot_be_assessed_failure(self):
        for basis, refs in [
            ("silence", ["synthetic:no-reply"]),
            ("technical-result", []),
        ]:
            header, sections = sample()
            header["outcome"] = {
                "status": "assessed-failure",
                "basis": basis,
                "evidence_refs": refs,
            }
            with (
                self.subTest(basis=basis),
                self.assertRaisesRegex(ValueError, "not an assessed outcome"),
            ):
                check(emit(header, sections))

    def test_internal_fixture_cannot_become_external_validation(self):
        header, sections = neutral()
        header["external_validation"] = True
        header["outcome"] = {
            "status": "assessed-success",
            "basis": "independent-use",
            "evidence_refs": ["synthetic:use"],
        }
        with self.assertRaisesRegex(ValueError, "not external validation"):
            check(emit(header, sections))

    def test_public_handoff_cannot_contain_private_parent_or_known_canary(self):
        header, sections = neutral()
        header["parent"]["visibility"] = "private"
        with self.assertRaisesRegex(ValueError, "Private parent"):
            check(emit(header, sections))
        header, sections = neutral()
        sections[HEADINGS[-2]] += " PRIVATE-SENTINEL"
        with self.assertRaisesRegex(ValueError, "Known private reference"):
            check(emit(header, sections), forbidden_refs=["PRIVATE-SENTINEL"])

    def test_source_backed_public_handoff_has_its_own_approval(self):
        header, sections = neutral()
        header["record_basis"] = "source-backed"
        header["parent"]["visibility"] = "public"
        with self.assertRaisesRegex(ValueError, "separate owner approval"):
            check(emit(header, sections))

    def test_state_transition_and_append_only_history(self):
        header, sections = sample()
        before = emit(header, sections)
        header["revision"] += 1
        sections["History"] += "\n\nLater: response still pending."
        check_transition(before, emit(header, sections))
        sections["History"] = "Replaced history"
        with self.assertRaisesRegex(ValueError, "history was rewritten"):
            check_transition(before, emit(header, sections))
        header, sections = sample()
        header.update(revision=2, work_state="qualifying")
        with self.assertRaisesRegex(ValueError, "Invalid lifecycle"):
            check_transition(before, emit(header, sections))

    def test_new_scope_needs_revision_even_without_old_approvals(self):
        header, sections = neutral()
        before = emit(header, sections)
        header["revision"] += 1
        sections[HEADINGS[0]] += " New permitted source."
        with self.assertRaisesRegex(ValueError, "Changed scope"):
            check_transition(before, emit(header, sections))


if __name__ == "__main__":
    unittest.main()

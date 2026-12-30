"""Lint the draft M1D Markdown interchange; never execute or grant authority."""

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

HEADINGS = (
    "Intent and permitted source",
    "Job, cluster and outcome question",
    "Existing supply and response",
    "Scope, contracts and dependencies",
    "Acceptance and proof",
    "Decisions and independent review",
    "Availability and maintenance",
    "Follow-up and observed outcome",
    "History",
)
STATES = {
    "intake",
    "qualifying",
    "scoped",
    "in-progress",
    "verification",
    "awaiting-acceptance",
    "available",
    "follow-up",
    "outcome-assessed",
    "deferred",
}
RESPONSES = {
    "unselected",
    "reuse",
    "connect",
    "curate",
    "coach",
    "improve",
    "compose",
    "create",
    "defer",
}
RISKS = {
    "normative-contract",
    "public-api",
    "security-boundary",
    "multi-repo-contract",
    "billing",
    "entitlements",
    "private-visibility",
    "destructive-migration",
}
APPROVALS = {
    "implementation",
    "acceptance",
    "publication",
    "outreach",
    "public-handoff",
}
CLASSIFICATIONS = {
    "owner-authorized-planning",
    "public-derived",
    "participant-identifiable",
    "internal-product",
    "restricted",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def parse(text):
    match = re.search(r"^```json\n(.*?)\n```", text, re.MULTILINE | re.DOTALL)
    require(match is not None, "Missing JSON metadata fence")
    header = json.loads(match[1])
    sections = {}
    matches = list(re.finditer(r"^## (.+)$", text, re.MULTILINE))
    for index, item in enumerate(matches):
        name = item[1]
        require(name not in sections, "Duplicate section")
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        sections[name] = text[item.end() : end].strip()
    require(
        tuple(sections) == HEADINGS, "Missing, extra or reordered work-record section"
    )
    require(all(sections.values()), "Empty work-record section")
    return header, sections


def scope_digest(header, sections):
    """Bind approvals to selected response/risk and the actual four scope sections."""
    scope = {
        "work_id": header["work_id"],
        "owner": header["owner"],
        "classification": header["classification"],
        "visibility": header["visibility"],
        "record_basis": header["record_basis"],
        "external_validation": header["external_validation"],
        "quality_ref": header["quality_ref"],
        "scope_revision": header["scope_revision"],
        "parent": header["parent"],
        "response": header["response"],
        "scope_kind": header["scope_kind"],
        "risk_flags": header["risk_flags"],
        "full_spec_refs": header["full_spec_refs"],
        "sections": {key: sections[key] for key in HEADINGS[:4]},
    }
    return hashlib.sha256(json.dumps(scope, sort_keys=True).encode()).hexdigest()


def check(text, forbidden_refs=()):
    header, sections = parse(text)
    require(
        type(header["format_version"]) is int and header["format_version"] == 1,
        "Unsupported work-record format",
    )
    for field in ("revision", "scope_revision"):
        require(
            type(header[field]) is int and header[field] > 0, "Invalid record revision"
        )
    require(
        isinstance(header["work_id"], str)
        and re.fullmatch(r"[A-Z0-9][A-Z0-9-]+", header["work_id"]),
        "Invalid work identity",
    )
    require(header["classification"] in CLASSIFICATIONS, "Unknown classification")
    require(header["visibility"] in {"private", "public"}, "Unknown visibility")
    require(
        header["record_basis"] in {"source-backed", "internal-exercise", "synthetic"},
        "Unknown evidence basis",
    )
    require(
        type(header["external_validation"]) is bool,
        "External validation must be explicit",
    )
    if header["record_basis"] != "source-backed":
        require(
            header["external_validation"] is False,
            "Internal or synthetic work is not external validation",
        )
    require(header["work_state"] in STATES, "Unknown work state")
    require(header["response"] in RESPONSES, "Unknown response decision")
    require(header["scope_kind"] in {"routine", "full-spec"}, "Unknown scope kind")
    require(set(header["risk_flags"]) <= RISKS, "Unknown escalation risk")
    if header["risk_flags"] or header["scope_kind"] == "full-spec":
        require(
            header["scope_kind"] == "full-spec",
            "Risky work requires the four-file pipeline",
        )
        refs = header["full_spec_refs"]
        require(
            set(refs) == {"spec", "tasks", "test-plan", "review-checklist"}
            and all(refs.values()),
            "Incomplete full-spec references",
        )
    approvals = header["approvals"]
    require(set(approvals) == APPROVALS, "Incomplete approval scopes")
    digest = scope_digest(header, sections)
    for decision in approvals.values():
        require(
            decision["status"] in {"not-requested", "pending", "approved", "denied"},
            "Unknown approval status",
        )
        if decision["status"] == "approved":
            require(
                isinstance(decision["ref"], str)
                and decision["ref"].strip()
                and type(decision["scope_revision"]) is int
                and decision["scope_revision"] == header["scope_revision"]
                and decision["scope_sha256"] == digest,
                "Missing or stale scoped owner decision",
            )

    def approved(scope):
        return approvals[scope]["status"] == "approved"

    checks = header["checks"]
    require(
        checks["verification"]
        in {"not-run", "passed", "failed", "blocked", "not-applicable"},
        "Unknown verification state",
    )
    require(
        checks["independent_review"]
        in {"pending", "passed", "findings", "not-applicable"},
        "Unknown independent review state",
    )
    active = {
        "in-progress",
        "verification",
        "awaiting-acceptance",
        "available",
        "follow-up",
        "outcome-assessed",
    }
    if header["work_state"] in active:
        require(approved("implementation"), "Active work lacks scoped owner approval")
    if header["work_state"] in {"available", "follow-up", "outcome-assessed"}:
        require(
            checks["verification"] == checks["independent_review"] == "passed"
            and approved("acceptance"),
            "Availability requires verification, independent review and owner acceptance",
        )
    require(
        header["availability"]["status"]
        in {"not-needed", "pending", "private", "published"},
        "Unknown availability status",
    )
    if header["availability"]["status"] == "published":
        require(
            approved("publication") and header["availability"]["ref"],
            "Publication lacks separate approval or artifact",
        )
        require(
            checks["verification"] == checks["independent_review"] == "passed"
            and approved("acceptance"),
            "Published work still needs verification and acceptance",
        )
    contact = header["follow_up"]["status"]
    require(
        contact
        in {
            "not-applicable",
            "not-contacted",
            "awaiting-approval",
            "awaiting-response",
            "responded",
            "declined",
        },
        "Unknown source follow-up state",
    )
    if contact in {"awaiting-response", "responded", "declined"}:
        require(
            approved("outreach") and header["follow_up"]["event_ref"],
            "Contact status lacks approved actual action evidence",
        )
    outcome = header["outcome"]
    require(
        outcome["status"]
        in {
            "pending",
            "insufficient-evidence",
            "assessed-success",
            "assessed-failure",
            "assessed-no-benefit",
        },
        "Unknown outcome status",
    )
    if outcome["status"].startswith("assessed-"):
        require(
            outcome["evidence_refs"]
            and outcome["basis"]
            in {
                "technical-result",
                "first-party-use",
                "owner-reported-response",
                "independent-use",
            },
            "Silence or missing evidence is not an assessed outcome",
        )
    if header["work_state"] == "outcome-assessed":
        require(outcome["status"].startswith("assessed-"), "Outcome is still pending")
    if header["external_validation"]:
        require(
            outcome["basis"] == "independent-use" and outcome["evidence_refs"],
            "External validation lacks independent-use evidence",
        )
    if header["visibility"] == "public":
        require(
            header["parent"]["visibility"] in {"public", "synthetic"},
            "Private parent reference in public work record",
        )
        require(
            header["classification"]
            not in {
                "restricted",
                "participant-identifiable",
                "owner-authorized-planning",
            },
            "Private classification in public work record",
        )
        require(
            not any(ref in text for ref in forbidden_refs),
            "Known private reference in public handoff",
        )
        if header["record_basis"] != "synthetic":
            require(
                approved("public-handoff"),
                "Public source-backed handoff needs separate owner approval",
            )
    return {
        "work_id": header["work_id"],
        "work_state": header["work_state"],
        "scope_sha256": digest,
        "authority": "lint only; no action authorized or executed",
    }


def load_forbidden_refs(path):
    record = json.loads(Path(path).read_text())
    require(
        isinstance(record, dict) and record.get("classification") in CLASSIFICATIONS,
        "Invalid forbidden-reference record",
    )
    refs = record.get("forbidden_refs")
    require(
        isinstance(refs, list)
        and refs
        and all(isinstance(ref, str) and ref.strip() for ref in refs),
        "Invalid forbidden-reference list",
    )
    return tuple(dict.fromkeys(refs))


def check_transition(previous, current, forbidden_refs=()):
    before, sections_before = parse(previous)
    after, sections_after = parse(current)
    check(previous, forbidden_refs=forbidden_refs)
    result = check(current, forbidden_refs=forbidden_refs)
    require(before["work_id"] == after["work_id"], "Work identity changed")
    require(after["revision"] > before["revision"], "Revision did not advance")
    transitions = {
        "intake": {"qualifying", "deferred"},
        "qualifying": {"scoped", "deferred"},
        "scoped": {"in-progress", "verification", "deferred"},
        "in-progress": {"verification", "deferred"},
        "verification": {"in-progress", "awaiting-acceptance", "deferred"},
        "awaiting-acceptance": {"in-progress", "available", "deferred"},
        "available": {"follow-up", "outcome-assessed"},
        "follow-up": {"outcome-assessed"},
        "outcome-assessed": {"qualifying"},
        "deferred": {"qualifying"},
    }
    require(
        after["work_state"] == before["work_state"]
        or after["work_state"] in transitions[before["work_state"]],
        "Invalid lifecycle transition",
    )
    changed = scope_digest(before, sections_before) != scope_digest(
        after, sections_after
    )
    require(
        not changed or after["scope_revision"] > before["scope_revision"],
        "Changed scope must advance and be reapproved",
    )
    require(
        sections_after["History"].startswith(sections_before["History"]),
        "Prior history was rewritten",
    )
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--forbidden-refs-file",
        type=Path,
        help="JSON record with classification and a nonempty forbidden_refs string list; keep real reference files private",
    )
    parser.add_argument("records", nargs="+", type=Path)
    args = parser.parse_args(argv)
    try:
        refs = (
            load_forbidden_refs(args.forbidden_refs_file)
            if args.forbidden_refs_file
            else ()
        )
        results = [
            check(path.read_text(), forbidden_refs=refs) for path in args.records
        ]
    except (ValueError, KeyError, TypeError, OSError) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        return 1
    for result in results:
        print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Real guide archive against disposable Registry DB; staged dependency copies."""

import hashlib, json, uuid
from pathlib import Path
from sqlalchemy import select
from sqlalchemy.orm import Session
from test_release_migration import disposable_database
from test_release_publish import release_database, NAMESPACE
from test_apds_publish_integration import (
    apds_database,
    LegacyStorage,
    reserve_legacy,
    finalize_legacy,
)
from test_apds_publication import tarball
from app.tools.domain.tools.entities import Namespace, Package, PackageVersion

W = Path("/Users/zackhine/projects/agentpm-project")
OUT = W / "agentpm/specs/2026-10-09-category-hardening/assets/release-band5/production"


def test_documented_build_archive_finalizes_and_receipt_resolves_to_persisted_selected_version(
    apds_db,
):
    root = Path(json.loads((OUT / "build-evaluation.json").read_text())["workspace"])
    storage = LegacyStorage()
    source = json.loads((root / "agent.json").read_text())
    lock = json.loads((root / "agent.lock").read_text())["packages"]
    root_raw = next((root / "target/agentpm").glob("*.tar.gz")).read_bytes()
    with Session(apds_db) as session:
        session.get(Namespace, NAMESPACE).handle = "zack"
        for folder in [
            root / ".agentpm/loops/zack/devwork-triage-loop/0.1.1",
            root / ".agentpm/profiles/zack/devwork-maintainer-style/0.1.1",
            root / ".agentpm/tools/zack/summarize-text/0.1.11",
        ]:
            manifest = json.loads((folder / "agent.json").read_text())
            package = Package(
                package_id=uuid.uuid4(),
                namespace_id=NAMESPACE,
                name=manifest["name"],
                kind=manifest["kind"],
                tool_slug="@zack/" + manifest["name"],
            )
            session.add(package)
            session.flush()
            files = {
                str(path.relative_to(folder)): path.read_bytes()
                for path in folder.rglob("*")
                if path.is_file()
                and not any(
                    part in {".venv", "__pycache__", "target"}
                    for part in path.relative_to(folder).parts
                )
                and path.name != "agent.json"
            }
            raw = tarball(manifest, files).getvalue()
            key = "stage/" + manifest["name"] + ".tar.gz"
            storage.objects[key] = raw
            session.add(
                PackageVersion(
                    package_id=package.package_id,
                    version=manifest["version"],
                    manifest=manifest,
                    runtime=manifest.get("runtime"),
                    python_resolution=lock[
                        manifest["kind"]
                        + ":@zack/"
                        + manifest["name"]
                        + "@"
                        + manifest["version"]
                    ].get("python_resolution"),
                    description=manifest["description"],
                    status="published",
                    sha_256=hashlib.sha256(raw).hexdigest(),
                    size_bytes=len(raw),
                    s3_key=key,
                )
            )
        session.commit()
        files = {
            name: (root / name).read_bytes()
            for name in ["README.md", "maintainer-context.md"]
        }
        upload, _ = reserve_legacy(session, storage, source, files=files)
        upload.expected_sha = hashlib.sha256(root_raw).hexdigest()
        upload.expected_size_bytes = len(root_raw)
        storage.objects[upload.tmp_key] = root_raw
        session.commit()
        receipt, status = finalize_legacy(session, storage, upload)
        assert status == 200, receipt
        session.commit()
        version = session.get(PackageVersion, int(receipt["id"]))
        assert version.manifest == source
        assert (
            "/agents/" + str(upload.package_id) + "/v0.1.0/overview" in receipt["url"]
        )
        assert version.apds_validation["status"] == "conformant"
        assert storage.objects[upload.final_key] == root_raw
        record = {
            "status": "pass",
            "scope": "Actual guide CLI archive finalized by real Registry service into disposable PostgreSQL schema; staged copies of installed dependencies; no production publication.",
            "receipt": receipt,
            "manifest_matches_guide": True,
            "apds": version.apds_validation,
            "archive_sha256": hashlib.sha256(root_raw).hexdigest(),
            "persisted_selected_version_inspected": True,
        }
        (OUT / "staged-build-publication.json").write_text(
            json.dumps(record, indent=2, default=str) + "\n"
        )

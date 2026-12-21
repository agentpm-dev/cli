# Python dependencies

A **Tool** can declare the Python libraries it needs. AgentPM records exact dependency versions and hashes, then installs the applicable distributions into a private environment on each consumer machine.

The everyday path is **declare → prepare → publish → install**. This reference follows that path first; resolver internals and compatibility details are expandable below.

| File or directory | What it holds                                                     | Who updates it                                           |
| ----------------- | ----------------------------------------------------------------- | -------------------------------------------------------- |
| `agent.json`      | Your Python minimum and dependency requirements.                  | You, as the Tool author.                                 |
| `agent.lock`      | The resolved portable dependency versions, markers and hashes.    | AgentPM; review and commit it.                           |
| `.agentpm/`       | The consumer's selected payload and machine-specific environment. | AgentPM on each consumer; keep it out of source control. |

A Python Tool **without declared dependencies** uses the selected interpreter without provisioning a managed dependency environment. All newly published Python Tools use the release/artifact format, whether or not they declare dependencies; see [Release integrity](release-integrity#one-version-multiple-artifacts).

## Declare requirements

Put requirements in `runtime.dependencies`. This is a root-field excerpt from `agent.json`:

```json
{
  "runtime": {
    "type": "python",
    "version": "3.11",
    "dependencies": [
      "pydantic>=2.8,<3"
    ]
  }
}
```

`runtime.version` is a minimum Python version, not an exact interpreter pin. Declare distributions here rather than bundling installed libraries into the Tool's files. The consumer still needs a compatible Python interpreter.

:::details[Requirement syntax and supported sources]

- Requirements are Python-only, using supported PEP 508 distribution syntax.
- Extras and disjoint Python/platform markers are supported.
- Overlapping duplicate distribution names fail lint; combine their constraints into one requirement.
- Local paths, editable installs and direct URLs are not supported dependency sources.
- AgentPM does not read `requirements.txt`, `pyproject.toml`, Poetry or a user uv lock as alternate sources of truth.
- Adding a declaration does not remove bundled files already selected by `files`.

:::

## Prepare and publish

Use AgentPM CLI **0.1.43 or later**. You do not need to install uv or turn your project into a uv project.

```bash title="Prepare the Tool's dependency lock"
agentpm lint --strict
agentpm publish --dry-run --refresh-python
```

The dry run resolves dependencies, writes the Tool's resolution under `roots["local:tool"]` in `agent.lock`, and builds an archive. It uploads nothing. Review the lock and commit it with your manifest and source before publishing.

Then publish to a namespace you control:

```bash title="Publish the prepared Tool"
agentpm publish --namespace your-namespace
```

Replace `your-namespace` with your namespace handle. Normal publication reuses the matching reviewed resolution. It fails if the lock is missing or stale; refresh with another dry run, rather than resolving silently during publication.

| Command                                      | Python dependency behavior                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `agentpm lint --strict`                      | Checks the authored definition.                                                                    |
| `agentpm publish --dry-run --refresh-python` | Explicitly resolves and records fresh dependency state; builds without uploading.                  |
| `agentpm package`                            | Reuses current recorded state and creates an archive/build descriptor for CI or later publication. |
| `agentpm publish`                            | Requires current recorded state and publishes the prepared version.                                |

:::details[Author locks, archive metadata and version compatibility]

### Which file gets which data?

| Location                                     | Written data / rule                                                                                                                                                                                             |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Author's `agent.lock`, `roots["local:tool"]` | Exact Python resolution and input fingerprint for the Tool being authored. This is separate from installed dependencies in `packages`; no synthetic installed-package entry or placeholder integrity is needed. |
| Published `agentpm-python.json`              | Generated resolution and its full canonical SHA-256 digest. The filename is reserved for AgentPM.                                                                                                               |
| Publisher's root `agent.lock`                | Omitted from dependency-bearing Tool archives, even if listed in `files`; unrelated workspace dependencies are not published as this Tool's Python contract.                                                    |
| Consumer's package entry                     | Records the installed Tool's portable resolution. Local runtime fingerprints stay outside the portable lock.                                                                                                    |

The Registry checks that the uploaded manifest, resolution and digest match the publication reservation before exposing the version.

### Reuse, refresh and CI

| Situation                                 | Behavior                                                                                                                                                                          |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current matching author lock              | Publish reuses the reviewed resolution. A fresh checkout needs neither a disposable cached resolution nor uv to reuse it.                                                         |
| Missing or stale resolution               | Publication fails before acquiring a resolver or starting upload. Prepare and review a new dry run.                                                                               |
| Multi-target CI build                     | Every target uses the same committed resolution, rather than independently resolving against the live index.                                                                      |
| `--refresh-python` without `--dry-run`    | Rejected before credentials are read, dependencies are resolved or the lock changes, even if the existing lock is valid.                                                          |
| Plain `agentpm install` in a Tool project | Creates/regenerates its `local:tool` root even without AgentPM package dependencies. Dry-run preparation creates or refreshes the Python resolution.                              |
| Full lock regeneration                    | Rebuilds installed package entries from the Registry plan while preserving the matching local Tool's resolution/fingerprint. Preserving stale state does not make it publishable. |
| Older `local:agent` Tool root             | Replaced by `local:tool` on regeneration/preparation; both roots are not kept for one Tool project.                                                                               |

### Lock-version behavior

| Case                                                         | Result                                                                                                                                                   |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Python dependency state                                      | Uses lock format v4.                                                                                                                                     |
| Existing v2/v3 without newer capabilities                    | Remains readable and retains its existing serialization.                                                                                                 |
| Unsupported future version                                   | Updated CLIs reject it without rewriting; already-released older CLIs are not changed retroactively.                                                     |
| Unchanged install                                            | Preserves existing lock bytes and timestamp. Locks remain pretty-printed for review.                                                                     |
| Regeneration                                                 | Never lowers an existing lock version.                                                                                                                   |
| Dependencies removed from the Tool                           | Next normal install drops local resolution/fingerprint; an existing v4 lock can remain v4. A project without Python state otherwise needs no v4 upgrade. |
| Frozen replay of an older lock missing required Python state | Fails with guidance to regenerate through a non-frozen install.                                                                                          |
| Agent Package or Skill publication                           | Skips Python-resolution lock reads; an unrelated malformed/future lock does not block it.                                                                |
| Python Tool with no declared dependencies                    | Omits the resolution and does not provision a dependency environment. Historical vendored releases keep their runtime behavior.                          |

### Progress and upload

- Interactive preparation displays `Preparing Python dependencies…` for both resolution and prepared-lock reuse.
- Dry-run output reports the distribution count and full digest, and builds the normal Tool archive without uploading.
- Uploads stream from disk. The Registry supplies per-artifact and aggregate limits before upload; a failed or partial upload does not expose a partial installable release.

:::

## Install and Run a Dependency-Bearing Tool

After publishing, install your Tool in a clean consumer workspace. Replace the package spec with its exact published identity and create `input.json` matching its input contract:

```bash title="Install and invoke your published Tool"
agentpm install @your-namespace/your-tool@0.1.0
agentpm run @your-namespace/your-tool@0.1.0 --input-file input.json
```

Install verifies the selected artifact, creates a private Python environment and installs compatible **locked wheels** with digest verification. It completes installation only after provisioning succeeds. A recorded source-distribution hash does not enable install-time source builds.

Running the Tool or calling it through an SDK uses that environment; neither action provisions or repairs it. If the environment is missing/stale, run `agentpm install`; use `agentpm install --refresh` for damaged installed packages. Keep `AGENTPM_PYTHON` consistent between install and run.

:::details[Environment identity, isolation and installation bounds]

### Environment identity

The consumer needs a compatible Python already installed. AgentPM uses its pinned uv to create the environment under `.agentpm/runtimes/python/`, separate from the extracted Tool. It does not download Python or modify global packages.

| Identity input                                                  | Effect                                                                                                     |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Package and version                                             | Separates different installed Tool releases.                                                               |
| Consumer target                                                 | Separates platform selections.                                                                             |
| Selected Python executable, implementation, major/minor and ABI | Separates incompatible interpreter selections. Selection follows the runtime minimum and `AGENTPM_PYTHON`. |
| Resolution digest                                               | Binds the environment to its recorded dependency set.                                                      |

Kernel release/build strings and Python patch versions are **not** directory keys. Keep `.agentpm/` in `.gitignore`; environments and fingerprints are machine-local, not portable lock data.

### Install and run decisions

| State or change                                              | What happens                                                                                                                                                         |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ready matching environment                                   | Reused without index access; the managed uv cache is reused too.                                                                                                     |
| Interrupted/failed provisioning                              | No completion record is written, so Run cannot use it. Retrying install converges to the recorded set.                                                               |
| Run begins                                                   | Checks the fingerprint and installed package inventory, then uses the environment's Python. It does not download missing dependencies or fall back to global Python. |
| Target, resolution or selected interpreter changed           | Run reports install/repair guidance. A different executable, major/minor or ABI uses a separate environment; old identities are not automatically pruned.            |
| Compatible kernel/Python patch update                        | Reuses the directory if live checks and the applicable package set still match.                                                                                      |
| Marker now selects a different locked package set            | Install resynchronizes that same directory. Markers are reevaluated at both install and run.                                                                         |
| Python update removed/relocated the venv's underlying binary | Reinstall repairs the directory, rather than choosing another solely because the patch version changed.                                                              |
| Provisioning/execution already holds the environment lock    | Local file locks prevent conflicting work; retry install after the running Tool finishes.                                                                            |

Installation is finalized only after provisioning and dependency checks succeed. Use `agentpm install --refresh` to repair damaged installed packages.

### Distribution and import rules

- Replay uses the exact applicable recorded set: no newer version, unrecorded dependency or silent expansion of an incomplete set.
- Every installed wheel must match a recorded SHA-256. Source builds stay disabled even when a source-distribution hash was recorded.
- Missing distributions, digest mismatches and no compatible wheel have distinct errors.
- Managed execution removes `PYTHONHOME` and `PYTHONPATH` after defaults, manifest values and invocation overrides have merged. External import paths cannot replace locked dependencies.
- Tool-local imports and explicit author-written `_vendor` imports remain supported. Tools without declared Python dependencies retain their existing environment behavior.

### Harness and vendored-content diagnostics

Harness dispatches installed Tools through `agentpm run --machine`, using these same checks. Preflight reports an unavailable/stale environment with reinstall guidance.

When declared dependencies and likely vendored distributions coexist, install warns about conflicting versions and portability. The advisory scan examines at most **2,000 entries through depth 4**. If it finds no vendor content but reaches a bound or skips unreadable entries, it reports the incomplete scan and what was skipped.

### Dependency-plan bounds

| Budget                                    | Limit / response                                                                                                  |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| One Tool's Python resolution              | 2 MiB.                                                                                                            |
| Complete `/v1/tools/install/resolve` plan | 8 MiB of compact JSON, including distinct package entries, resolutions, envelope and final newline.               |
| Aggregate budget exceeded                 | HTTP 422, `resolution_too_large`, instead of a partial plan. Reduce root dependencies to resolve a smaller graph. |

These budgets are separate from incoming request limits and local lockfile size; a pretty-printed lock can be larger than the compact response.

### Maintained source examples

- [validate-order](https://github.com/agentpm-dev/agentpm-examples/tree/main/tools-python/validate-order) demonstrates real Pydantic imports and native `pydantic-core`. Publish its source in your namespace before using its consumer commands; the source link does not identify a published package.
- [summarize-text](https://github.com/agentpm-dev/agentpm-examples/tree/main/tools-python/summarize-text) demonstrates OpenAI dependencies, a complete author lock and native-wheel installation. When migrating a new version, remove the old vendored distribution directories instead of carrying workstation-specific binaries forward; prior published bytes remain unchanged.
- [native-release-check](https://github.com/agentpm-dev/agentpm-examples/tree/main/publishing/native-release-check) compiles and ships a C helper with a Python entrypoint. The helper adds one to an input integer. Its compiled executable makes the payload target-specific; the publication workflow builds it separately on each supported platform.

:::

## Tool Payload Compatibility

The Tool's own shipped files and its separately installed Python dependencies have different compatibility rules:

| Payload classification           | Meaning                                                                                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `any`                            | Shipped files are recognized portable source/data or recognized portable binary assets. Dependencies may still need platform-specific wheels. |
| Concrete target                  | Bundled native, bytecode, environment/distribution state or unrecognized content narrows the artifact to the build machine's target.          |
| Historical unknown compatibility | No target claim is invented for an older archive.                                                                                             |

`any` is not a guarantee that a Tool's OS assumptions, external programs or dependency wheels work everywhere. Package on the actual target for native payloads; relabeling is not cross-compilation.

:::details[Classification, explicit file collection and binary diagnostics]

### How the payload target is chosen

Packaging inspects the completed archive and reports its classification:

```text title="Portable payload diagnostic"
✓ Tool payload: any (format: tar.gz)
```

| Shipped content                                                                                                             | Classification / rule                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Recognized portable source/data or binary assets                                                                            | Can qualify as `any`. Declared dependencies are installed separately, so even Pydantic's native wheel does not narrow a source-only payload. |
| Bundled native libraries/executables, bytecode, environment snapshots, installed-distribution state or unrecognized content | Uses the build machine's concrete target, such as `aarch64-apple-darwin`. AgentPM does not cross-compile or certify foreign binaries.        |
| First-party/pure source under `_vendor`                                                                                     | Can still qualify as `any`; bundled native vendor files cannot.                                                                              |
| Unknown executable or symlink                                                                                               | Prevents an `any` claim. A Python source file's executable bit alone does not make it native.                                                |
| Embedded `.whl`                                                                                                             | Blocked; declare the dependency instead.                                                                                                     |
| Missing literal selection in `files`                                                                                        | Packaging fails rather than omitting the path.                                                                                               |

Install verifies the release, selects the exact target before `any`, checks archive bytes and prepares recorded dependencies before success. Release integrity belongs in the portable lock; selected artifacts/interpreters stay in `.agentpm/`. Existing archives retain their bytes and read/install behavior; no target is invented for a legacy release.

### Text and metadata recognition

Text must be UTF-8 without binary controls or native signatures. Extension and special-basename matching is case-insensitive. The [portable-format inventory](https://github.com/agentpm-dev/cli/blob/main/crates/agentpm-sdk/contracts/tool-payload-formats-v1.json) is the CLI's checked-in authority for suffixes, basenames, prefixes and binary signatures.

| File case                                                              | Recognition rule                                                                                                                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Python source, notebook JSON, templates, queries and `.in` inputs      | Covered by the inventory, including `MANIFEST.in` and `requirements.in`. Shipping an input does not execute builds or resolve dependencies. |
| JavaScript/TypeScript, RTF and unlisted media                          | Unrecognized by this Python-payload policy; remain target-specific.                                                                         |
| Exact `.env` basename or `.env.` prefix                                | Can qualify as text configuration. `.envrc`, `.environment` and `.gitignore` do not get this exception. This is not a secret scan.          |
| Single-file `.egg-info`, or `PKG-INFO` within an `.egg-info` directory | Can qualify as text metadata; other members are checked normally, and metadata remains in the archive.                                      |
| `.dist-info`, virtualenv/site-packages state and bytecode              | Remain conservatively classified.                                                                                                           |

### Directory Collection and Explicit Inclusion

This is a collection policy for literal directories in a Python Tool's `files`, separate from format recognition:

| Selection or file                                        | Collection behavior                                                                                                                        |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Ordinary parent directory                                | Traversed with a case-insensitive incidental-file policy that skips Git metadata, Python cache/environments, OS metadata and dotenv files. |
| Directory with a direct regular-file `pyvenv.cfg` marker | Whole environment is skipped, even with a custom name. Detection reads neither the marker contents nor executes Python.                    |
| Exact `.env.example`, including case variants            | Kept by the incidental dotenv exception. `.env.sample`, `.env.template` and `.env.dist` need explicit inclusion.                           |
| Explicit excluded file                                   | That file is kept.                                                                                                                         |
| Explicit excluded directory                              | Its whole subtree is kept; listing only its ordinary parent does not disable filtering below the parent.                                   |
| Explicit child under a skipped parent                    | Still collected, independently of manifest entry order.                                                                                    |
| Required entrypoint file                                 | Kept without pulling in its whole enclosing environment.                                                                                   |
| Symlink                                                  | Target is not followed to collect more files.                                                                                              |

For example, this root-field excerpt deliberately includes the cache subtree and `.env.template`, while `mypkg` itself is traversed normally:

```json title="Explicit inclusion (agent.json excerpt)"
{
  "files": ["mypkg", "mypkg/__pycache__", ".env.template"]
}
```

The [collection inventory](https://github.com/agentpm-dev/cli/blob/main/crates/agentpm-sdk/contracts/tool-payload-formats-v1.json) supplies the environment/marker names. It is not `.gitignore` interpretation, a credential scan or a general ignore system; an example env filename is not proof that its contents are safe.

Explicit inclusion never bypasses signature, blocked-archive, safe-path or entry-count checks. Intentional vendor/metadata/native/template files still undergo normal checks. Makefile, Dockerfile, CODEOWNERS and project-config names are not automatically removed or made portable; surviving unrecognized files can narrow compatibility.

### Binary Recognition and Diagnostics

PNG, JPEG, WebP, PDF and WOFF2 have bounded header checks from the inventory. Every required check must match; recognition does not perform full decoding, structural validation or malware scanning.

| Finding                                                         | Result / corrective action                                                                                                                                      |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recognized suffix with missing, truncated or disagreeing header | Packaging fails. For GIF bytes named `icon.png`, rename to the actual format or supply valid PNG data, then update manifest paths and code/template references. |
| Correctly named `.gif`                                          | Currently unrecognized and can still narrow the target. Prior acceptance does not exempt a new publication from current checks.                                 |
| Concrete-target narrowing                                       | Warning names the file, reason and target. Narrowing alone does not fail publication or change strict lint behavior.                                            |
| Header mismatch                                                 | Error with corrective guidance and nonzero exit before publication; a valid existing local archive is preserved.                                                |
| Incidental omission or explicit override                        | `Info:` on stderr, including quiet/CI. Identifies the policy and skipped path, not an invented count from an unvisited subtree.                                 |

Warnings/errors remain visible in quiet and noninteractive CI output. Collection decisions also remain structured diagnostics; informational decisions can coexist with `any` without changing strict behavior.

The build/publish classification metadata records `target`, `format` and `diagnostics` under `artifact`. Successful builds keep information/warnings (or an empty array); failed builds keep structured errors instead of a successful descriptor. This metadata is not an author-maintained file or written into `agent.json`, `agent.lock` or `agentpm-python.json`. Publish has no `--machine` mode; a dry run reports classification without uploading.

Omissions change the next archive's bytes. Reproducing them requires the same source, manifest, collection policy and tooling; a CLI upgrade can change collection policy. `any` describes those files, not every OS assumption, external service or dependency wheel.

:::

## Resolution and resolver details

Open the part you need when inspecting a lock or diagnosing preparation.

:::details[How the portable dependency set is resolved]

### What AgentPM Resolves

#### Resolve, record, replay

1. Read declared requirements from `agent.json`; they are the source of truth, not a project's `requirements.txt`, `pyproject.toml`, Poetry or user uv lock.
2. Resolve direct and indirect requirements across supported Mac/Linux/Windows targets using pinned uv. AgentPM creates its own isolated temporary inputs and uv lock, with source builds disabled.
3. Export that exact lock with all applicable distribution digests. If source-building is needed just to obtain metadata, resolution fails without executing the build backend.
4. Record versions, conditional markers and wheel/source-distribution SHA-256 sets. The consumer later chooses a compatible locked wheel; a recorded source hash does not enable source builds.

No author's chosen wheel filename, platform, interpreter path or environment is recorded as portable dependency identity.

#### Reuse versus refresh

| Input or state                                                          | Effect                                                                                                                                          |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Matching committed resolution                                           | Reused rather than refreshed on every publish.                                                                                                  |
| Changed requirements, Python minimum, supported targets or resolver pin | Invalidates the input fingerprint.                                                                                                              |
| `publish --dry-run --refresh-python`                                    | Explicitly resolves again against the available index.                                                                                          |
| Index contents change later                                             | Pinning uv fixes resolver semantics, not future index contents. Reproduction comes from retaining and hash-verifying the exact recorded result. |

Portable resolution does not promise byte-identical environments on every platform.

#### Cache and validation boundaries

| Item                                                       | Role / limit                                                                                                                        |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Per-user `python-resolutions/` cache                       | Disposable preparation accelerator, never publication's source of truth. Deleting it cannot change a valid committed resolution.    |
| Old project `target/agentpm/python-resolutions/` directory | No longer read/written; prepare a v4 lock before publishing.                                                                        |
| Graph-free v1 resolution                                   | Validates entries and authored root coverage, but cannot infer a missing transitive dependency. The resolver supplies the full set. |

Native/parser regression cases cover known conditional dependency preservation; they do not prove arbitrary transitive closure from the serialized object. Your project does not need conversion to uv.

:::

:::details[Managed uv version, cache and overrides]

### Managed Resolver

AgentPM pins **uv 0.13.5** and never searches `PATH` for uv.

#### Acquisition and reuse

| Situation                         | Behavior                                                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Tool has no declared dependencies | No resolver download.                                                                                                 |
| First required acquisition        | Download the approved standalone binary through Registry storage; verify its compiled-in SHA-256 and exact version.   |
| Managed cache                     | OS per-user directory, `runtimes/uv/0.13.5/<target>/`, outside the project.                                           |
| Later execution                   | Recheck the version; managed copies also have their digest checked.                                                   |
| `AGENTPM_UV_PATH` override        | Must name an existing binary file reporting the exact pin. Relative paths use the current directory, not PATH lookup. |

#### Preprovisioned binary

With an exact-version binary already provisioned, replace the illustrative path below with its real location:

Bash (macOS/Linux/WSL):

```bash title="Use a preprovisioned resolver"
export AGENTPM_UV_PATH=/opt/company/uv-0.13.5/uv
agentpm publish --dry-run --refresh-python
```

PowerShell (native Windows):

```powershell title="Use a preprovisioned resolver"
$env:AGENTPM_UV_PATH = 'C:\Tools\uv-0.13.5\uv.exe'
agentpm publish --dry-run --refresh-python
```

A mismatched version is an error, not a warning. The override avoids binary acquisition; a fresh resolution still needs dependency-index access. It needs no resolver key or new website configuration.

#### Diagnose failures

Downloads honor standard HTTP/HTTPS proxies and have explicit connection/total deadlines. Optional CLI telemetry uses a separate client that does not inherit proxies.

| Failure                          | Interpretation / next check                                                                                                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Network/proxy failure            | Transport could not reach the required host.                                                                                                                                    |
| Registry/storage HTTP 403 or 404 | Pin/target is not mirrored or accessible; 404 can also mean the API route is undeployed. Check route, mirror object and storage permissions rather than assuming a proxy error. |
| Other HTTP service failure       | Server/storage failure, distinct from transport failure.                                                                                                                        |
| Binary digest mismatch           | Downloaded managed bytes do not match the approved digest.                                                                                                                      |
| Override version mismatch        | Supply the exact pin instead of another installed uv.                                                                                                                           |
| Unsupported target               | Fails before download, naming supported targets and the override.                                                                                                               |
| Dependency-resolution failure    | Resolver could not produce the required dependency set; distinct from acquiring the binary.                                                                                     |

Maintainer mirror ingestion and permanent-retention requirements are recorded in the Registry repo's `app/tools/domain/tools/RESOLVER_STORAGE.md`.

:::

:::details[Portable resolution fields and an illustrative JSON shape]

### Portable resolution shape

The requirements above produced the following **selected fields** in an actual generated `agentpm.python-resolution.v1` resolution. Only Pydantic and one of its distribution hashes are shown; the real result contains all five distributions and every recorded hash. This excerpt is not a complete lock to copy by hand.

```json title="Selected fields from the Pydantic resolution"
{
  "type": "agentpm.python-resolution.v1",
  "python": {
    "requires": ">=3.11"
  },
  "requirements": [
    "pydantic>=2.8,<3"
  ],
  "packages": [
    {
      "hashes": [
        "sha256:653a2ad9f6d8858529c77c72717d0ea991d6c6837fe683246b2f4b2bbfc3fadc"
      ],
      "marker": "(platform_machine == 'AMD64' and sys_platform == 'win32') or (platform_machine == 'arm64' and sys_platform == 'darwin') or (platform_machine == 'x86_64' and sys_platform == 'darwin') or (platform_machine == 'x86_64' and sys_platform == 'linux')",
      "name": "pydantic",
      "version": "2.14.4"
    }
  ]
}
```

| Field                        | Meaning                                                          |
| ---------------------------- | ---------------------------------------------------------------- |
| `type`                       | Literal `agentpm.python-resolution.v1`.                          |
| `python.requires`            | Supported Python requirement derived from the manifest minimum.  |
| `requirements`               | Normalized authored root requirements.                           |
| `packages[].name`, `version` | Every resolved distribution's normalized name and exact version. |
| `packages[].marker`          | Optional conditional PEP 508 marker.                             |
| `packages[].hashes`          | Nonempty set of allowed distribution SHA-256 digests.            |

Requirements, packages and hash arrays have deterministic ordering. The digest uses RFC 8785/JCS canonical JSON; see [Release integrity](release-integrity). The object locks distributions/conditional branches, not a selected wheel filename, architecture, interpreter path or virtualenv.

#### Portable lock versus local selection

| Surface                                                              | Compatibility behavior                                                                             |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| One logical package key, e.g. `tool:@your-namespace/your-tool@0.1.0` | Represents every target. Do not add target-qualified keys or hand-edit generated locks.            |
| CLI lock parser                                                      | Rejects unknown fields and unsupported future versions without rewriting.                          |
| Read-only SDK metadata loading                                       | Supports additive fields in known v2/v3/v4 locks; this does not support arbitrary future versions. |
| `.agentpm/`                                                          | Keeps the consumer's selected artifact and local environment.                                      |

:::

## Migration and network setup

:::details[Move an existing vendored Tool to declared dependencies]

### Migrate a vendored Python Tool

Existing `_vendor` Tools remain valid. There is no forced republish, and an old
version keeps its legacy/unknown compatibility and original signed bytes.
Vendoring is a legacy/manual dependency strategy: copying native libraries from
one workstation can make an otherwise portable Tool unusable on other platforms.

To migrate an upcoming version:

1. Bump `agent.json.version`; published versions are immutable.
2. Declare Python requirements in `runtime.dependencies` and keep the minimum
   `runtime.version` accurate.
3. Remove the old vendored distribution directories from the new payload and
   remove code that prepends them to Python's import path. Keep intentional
   first-party source/data listed in `files`. AgentPM does not delete bundled
   files merely because their packages are declared as dependencies.
4. Run `agentpm publish --dry-run --refresh-python`, review the generated lock,
   and commit the manifest, source and lock.
5. Publish the new version with an explicit namespace, then install and run it
   in a clean consumer. Test every supported platform where the Tool's behavior
   or bundled native content differs. Use the CI matrix for native payloads.

Consumers upgrade with `agentpm install @your-namespace/your-tool@NEW_VERSION`;
the CLI updates the manifest/lock/install state. Do not lower the lock version,
copy dependencies into global Python or edit `.agentpm/` to simulate migration.
Python and Node SDK **0.1.17+** use CLI **0.1.43+** for every Tool call, including
legacy Tools; upgrading the CLI alone does not upgrade the SDK. See
[Python SDK](/docs/v0.2/reference/sdk/python) and [Node SDK](/docs/v0.2/reference/sdk/node).

:::

:::details[Required hosts, proxies, caches and offline preparation]

### Networks, proxies and preprovisioned hosts

#### Required network destinations

| Destination                                                      | Used for                                                                                            |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Selected Registry; official origin `api.agentpackagemanager.com` | Package/resolve metadata and resolver acquisition routes.                                           |
| Presigned object-storage hosts in returned URLs                  | Resolver and package objects in Registry-configured storage; do not assume a fixed bucket endpoint. |
| Python index/distribution hosts                                  | Locked package metadata and wheels; default PyPI uses `pypi.org` and `files.pythonhosted.org`.      |

Required transfers honor standard `HTTP_PROXY`, `HTTPS_PROXY` and `NO_PROXY` settings. Runtime resolver acquisition does not require GitHub access.

#### Shared resolver cache

The cache is per user and shared across projects:

| Platform | Resolver directory                                                  |
| -------- | ------------------------------------------------------------------- |
| macOS    | `~/Library/Caches/com.agentpm.AgentPM/runtimes/uv/0.13.5/<target>/` |
| Linux    | `${XDG_CACHE_HOME:-~/.cache}/agentpm/runtimes/uv/0.13.5/<target>/`  |
| Windows  | `%LOCALAPPDATA%\agentpm\AgentPM\cache\runtimes\uv\0.13.5\<target>\` |

#### Supported host targets

- `aarch64-apple-darwin`
- `x86_64-apple-darwin`
- `x86_64-unknown-linux-gnu`
- `x86_64-pc-windows-msvc`

Released Linux CLI 0.1.43 requires glibc 2.39 or newer. Linux arm64 and musl hosts are unsupported because AgentPM does not ship CLI releases for them; this is not an upstream uv limitation.

#### Offline preparation

| Preprovisioned item                                         | What it does and does not cover                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Exact-pin `AGENTPM_UV_PATH` binary                          | Avoids resolver download after its version check; does not remove fresh index access. |
| AgentPM payloads and every required compatible locked wheel | Also needed for a fully offline install.                                              |
| Accessible managed package mirror                           | An alternative to the default public index/distribution hosts.                        |

Preprovision and verify these inputs before disconnecting. See [agent.lock](/docs/v0.2/reference/cli/install#agentlock) for frozen rules and [Environment](environment#tool-environment-precedence) for overrides.

:::

## Troubleshooting

| Symptom                            | Next step                                                                                                                    |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Author resolution missing/stale    | Run `agentpm publish --dry-run --refresh-python`, review and commit the lock.                                                |
| Consumer environment missing/stale | Reinstall with the selected Python; use `--refresh` to repair damaged packages.                                              |
| No compatible wheel                | Check the selected interpreter/target and the Tool's locked dependency support. AgentPM does not fall back to source builds. |
| Resolver version mismatch          | Supply the exact managed pin, rather than an arbitrary uv binary.                                                            |
| Resolver download 403/404          | The resolver may not be mirrored or accessible; distinguish this from a proxy/transport failure.                             |
| File format/header mismatch        | Correct the source file or declared path and rebuild; do not relabel an invalid file to claim portability.                   |

See [agent.lock](/docs/v0.2/reference/cli/install#agentlock) for complete lock and frozen rules, [Environment](environment#tool-environment-precedence) for overrides, and [Release integrity](release-integrity) for target selection and provenance.

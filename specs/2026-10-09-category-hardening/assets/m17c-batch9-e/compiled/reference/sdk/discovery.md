# SDK package discovery

The Node and Python SDKs resolve installed Agent Packages and Components from the filesystem. They do not query the Registry, download releases or repair local runtimes. Use [agentpm install](/docs/v0.2/reference/cli/install) for installation and [Registry discovery](/docs/v0.2/reference/registry-discovery) for remote browsing.

## Supported loaders

| Kind                            | Node            | Python           | Local directory      |
| ------------------------------- | --------------- | ---------------- | -------------------- |
| Tool                            | `load`          | `load`           | `.agentpm/tools`     |
| Agent Package (`agent`)         | `loadAgent`     | `load_agent`     | `.agentpm/agents`    |
| Skill                           | `loadSkill`     | `load_skill`     | `.agentpm/skills`    |
| Knowledge                       | `loadKnowledge` | `load_knowledge` | `.agentpm/knowledge` |
| Memory Blueprint                | `loadMemory`    | `load_memory`    | `.agentpm/memory`    |
| Instruction Profile (`profile`) | `loadProfile`   | `load_profile`   | `.agentpm/profiles`  |
| Loop                            | `loadLoop`      | `load_loop`      | `.agentpm/loops`     |

Templates have no SDK definition loader; instantiate them with [agentpm new](/docs/v0.2/reference/cli/new). `loadMemoryContract` / `load_memory_contract` reads a contract from an already loaded Memory Blueprint, not a package selector.

## Workspace root

The SDK searches the application's current working directory and its parent directories. It uses the **nearest directory containing a recognized marker** as the workspace root.

| Marker                                                                    | Node | Python |
| ------------------------------------------------------------------------- | ---- | ------ |
| `agent.json`, `agent.lock`                                                | Yes  | Yes    |
| `pyproject.toml`                                                          | No   | Yes    |
| `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `lerna.json`, `.git` | Yes  | Yes    |

If no marker exists, use the original resolved working directory. Marker existence is enough; discovery does not first validate its contents. A nested `package.json` can therefore stop lookup before a parent's `agent.lock`. A directory override changes the package search base, not workspace-root selection or the default lock location.

## Directory overrides

For each kind, search bases in this order:

1. Nonempty function option: Node `options.<kind>DirOverride`, Python `<kind>_dir_override`.
2. Nonempty matching process environment variable from the table below.
3. The kind's directory under the discovered workspace `.agentpm`.
4. The kind's directory under the user's `.agentpm` home directory.

| Kind                | Environment variable    | Override option (Node / Python)                   | Directory suffix |
| ------------------- | ----------------------- | ------------------------------------------------- | ---------------- |
| Tool                | `AGENTPM_TOOL_DIR`      | `toolDirOverride` / `tool_dir_override`           | `tools`          |
| Agent Package       | `AGENTPM_AGENT_DIR`     | `agentDirOverride` / `agent_dir_override`         | `agents`         |
| Skill               | `AGENTPM_SKILL_DIR`     | `skillDirOverride` / `skill_dir_override`         | `skills`         |
| Knowledge           | `AGENTPM_KNOWLEDGE_DIR` | `knowledgeDirOverride` / `knowledge_dir_override` | `knowledge`      |
| Memory Blueprint    | `AGENTPM_MEMORY_DIR`    | `memoryDirOverride` / `memory_dir_override`       | `memory`         |
| Instruction Profile | `AGENTPM_PROFILE_DIR`   | `profileDirOverride` / `profile_dir_override`     | `profiles`       |
| Loop                | `AGENTPM_LOOP_DIR`      | `loopDirOverride` / `loop_dir_override`           | `loops`          |

Overrides name the **kind base directory**, not an individual installed package or its `agent.json`. Relative override paths are relative to the current working directory. Node's home fallback requires a nonempty `HOME`; Python uses `Path.home()`, including its platform fallback when `HOME` is absent. Tool `env` options are for invocation and do not change discovery environment variables. `loadAgent` / `load_agent` supports all seven directory overrides, applying each to that dependency kind; `loadSkill` / `load_skill` supports Skill and Tool overrides.

## Directory layout

Within each search base, a scoped name `@scope/name` (or `scope/name`) tries these name directories in order:

```text
<base>/@scope/name/<version>/agent.json
<base>/scope/name/<version>/agent.json
<base>/scope__name/<version>/agent.json
<base>/scope-name/<version>/agent.json
```

Unscoped names use `<base>/<name>/<version>/agent.json`. The first matching layout wins for the selected version. Scanning considers valid semantic-version directory names containing `agent.json`; a missing manifest is not a candidate. Installed manifest `version` must equal the selected directory version. This is a consistency check, not release-integrity verification.

## Selectors

All loaders take a string shaped `@scope/name@selector`. There is **no implicit selector** when the suffix is omitted. Use an exact installed version for reproducible lookup.

| Selector                                   | Node                                                       | Python                                                                                             |
| ------------------------------------------ | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `@scope/name@1.2.3`                        | Exact version lookup across bases                          | Exact version lookup across bases                                                                  |
| `@scope/name@latest`                       | Highest valid installed version in the first eligible base | Highest valid installed version in the first eligible base                                         |
| `@scope/name@^1.2.3`, `@scope/name@~1.2.3` | npm `semver` range                                         | SDK expands caret/tilde to comparator bounds                                                       |
| `@scope/name@>=1.2.3 <2.0.0`               | npm comparator range                                       | AND of Python `semver.match` comparators; spaces or commas separate comparators                    |
| npm wildcard, partial, hyphen or OR ranges | Accepted when npm `semver.validRange` accepts them         | Not a general npm-range parser; do not rely on npm syntax beyond supported caret/tilde/comparators |
| Missing or literally empty suffix          | Invalid spec                                               | Invalid spec                                                                                       |
| Whitespace-only suffix after `@`           | Trimmed to npm empty range, effectively `*`                | Trimmed to latest                                                                                  |

Exact lookup checks each base for that version. Range/latest lookup selects the highest qualifying version **within each base**, then returns from the first base with a match. It never merges all bases to choose a global highest version. Thus a local `1.0.0` can beat a home `2.0.0` for `latest`; an explicit `2.0.0` can still find home when absent locally.

Node range matching excludes prereleases unless the range explicitly permits them; `latest` sorts all valid installed versions, including prereleases. Python comparator matching does not add npm's prerelease exclusion: `>=1.0.0 <2.0.0` can include `1.1.0-beta.1`. For exact cross-language behavior prefer exact `x.y.z` pins. Node's semver parser can accept noncanonical version spellings; the subsequent directory/manifest lookup uses the original selector string, so do not rely on normalization to rewrite an installed directory name.

## Lock resolution

`loadAgent` / `load_agent` and `loadSkill` / `load_skill` read the workspace `agent.lock`, or the explicit `lockfileOverride` / `lockfile_override` path. A relative explicit path is relative to the current working directory. The lock does not choose the top-level selector's version; filesystem discovery selects that first, then the matching lock root supplies its composition.

Both SDKs accept lockfile versions **2, 3 and 4**, require object `packages` and `roots`, validate package keys shaped `kind:name@version`, required package strings and root references/kinds, and reject malformed or unsupported locks. Historical missing-lock error messages mention v2 for Agent Packages or v3 for Skills; those messages do not narrow the accepted set.

| Operation                       | Resolution rule                                                                                                                                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agent Package root              | Requires `roots["agent:<requested-name>@<installed-version>"]`; it does not fall back to the manifest dependency lists.                                                                                   |
| Agent Package composition       | Uses exact package keys from root `tools`, `skills`, `knowledge`, `memory`, `profiles`, nullable `loop`; carries package `integrity` into results.                                                        |
| Skill root exists               | Resolves its root `tools` references.                                                                                                                                                                     |
| Skill root absent               | An authored version string must match an exact lock package key; it is not reinterpreted as a range. Without a version, exactly one locked Tool with that name must exist. Zero or multiple matches fail. |
| Locked dependency not installed | Returns `root: null`, `manifestPath: null` (`None` in Python); no download or repair.                                                                                                                     |
| Reserved declarations           | Returns historical Knowledge/Memory/Profile `reserved` references; these are distinct from resolved components.                                                                                           |

Names in root keys must match the requested identity spelling; installed-directory aliases do not rewrite lock keys. Loading an Agent Package does not load Skill instructions, validate every Memory contract, or prove execution readiness. Use the specific definition loaders and Harness preflight as appropriate.

## Errors and language differences

Node SDK-generated discovery errors are `Error` rejections; Python uses `ValueError` for invalid input and `FileNotFoundError` for missing packages or locks. Filesystem/JSON errors can also propagate. Neither language provides a public discovery error-code enum.

| Condition                                                  | Node                                                                      | Python                                                                                                                                                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Invalid non-semver range                                   | Rejects with `Invalid version/range` before scanning                      | Tool/Agent/Skill/Knowledge generally fall through to no-match; Memory/Profile/Loop have an additional comparator check that can raise `ValueError`. This check is not a complete npm syntax validator. |
| Installed manifest version mismatch                        | Throws at the selected candidate                                          | Exact-path `ValueError` can be caught by the selector's range fallback; a subsequent no-match or mismatch can surface instead. Do not depend on identical diagnostics.                                 |
| Agent Package's installed Knowledge has malformed metadata | Manifest reader error propagates                                          | Reader errors propagate; missing payloads instead return `mode: None` with null paths.                                                                                                                 |
| Tool load for another Component                            | Tries other known kinds and reports the matching loader when discoverable | Similar guidance, with language-specific names and exception paths; discovery probes do not inherit the Tool directory override.                                                                       |

Metadata loaders use targeted field checks, not full schema validation. Knowledge paths are derived, not proof of readable content; missing locked dependency paths are nullable. Memory Blueprint loading performs additional generated-file/path checks. Exact return fields and exceptions are defined in [Node](/docs/v0.2/reference/sdk/node#types) and [Python](/docs/v0.2/reference/sdk/python#types).

## Short lookup examples

Prerequisite: `agentpm install @zack/devwork-maintainer-style@0.1.1` has completed in the workspace. These examples only inspect the definition; the range selects from installed versions.

```typescript
import { loadProfile } from "@agentpm/sdk";
const profile = await loadProfile("@zack/devwork-maintainer-style@^0.1.0");
console.log(profile.version); // 0.1.1 in a workspace containing only this version
```

```python
from agentpm import load_profile
profile = load_profile("@zack/devwork-maintainer-style@^0.1.0")
print(profile["version"])  # 0.1.1 in a workspace containing only this version
```

For a custom install base, pass its absolute kind directory through the function option above, or set the matching process environment variable. The default lock remains workspace-local. See [installation and frozen replay](/docs/v0.2/reference/cli/install) for creating and maintaining the installed graph.

**Tested with:** Node and Python SDKs **0.1.18**, with CLI **0.1.48**.

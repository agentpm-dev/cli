# Release integrity

This reference explains the identity and provenance checks used when distributing and installing packages. Use AgentPM CLI **0.1.43 or later** for release/artifact support; use [Signing](/docs/v0.2/security/signing) for the authoring workflow. All newly published Python Tools use an immutable `agentpm.package.release.v1` release, even when they have no declared Python dependencies. Node Tools and other
package kinds use the single-archive format.

The two current publication paths use different identities:

| Format                          | Used by                                                         | What the version identifies                                     |
| ------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| Release plus artifact inventory | Python **Tool**, with or without declared dependencies.         | A logical release document listing one or more target archives. |
| Single archive                  | Node **Tool** and non-Tool kinds, such as an **Agent Package**. | One archive, identified by its archive digest.                  |

The published examples below show both forms.

## One version, multiple artifacts

A release is one logical package identity and semantic version. Its inventory
contains independently downloadable target archives; it is not several package
versions. A pure-source Python Tool can publish one `any` artifact even when its
declared dependencies need native wheels, because dependencies are installed
separately for each consumer. Bundling native executables/libraries makes the
payload concrete-target-specific.

Supported concrete targets are:

- `aarch64-apple-darwin`: Apple Silicon macOS;
- `x86_64-apple-darwin`: Intel macOS;
- `x86_64-unknown-linux-gnu`: Linux x86-64 with glibc (CLI 0.1.43 requires glibc 2.39+);
- `x86_64-pc-windows-msvc`: Windows x64.

An `any` artifact contains recognized portable file formats, but the Tool can still depend on OS-specific behavior, external programs or dependency wheels that are unavailable on some hosts. The label describes the shipped payload, rather than promising that the whole Tool works everywhere.

For native payloads, build on each platform you intend to support; changing the target label does not cross-compile the files. File permissions can also affect classification, so executable text files may produce different results on Unix and Windows. If a CI matrix produces a mix of `any` and concrete-target claims, the release check rejects it. Use the classification diagnostics to correct the source or permissions and rebuild, rather than relabeling artifacts or dropping outputs.

Every intended target must be included when the release is finalized. Adding or
replacing an artifact requires a new semantic version. A failed matrix build
must prevent publication; partial uploads never become a partial installable
version.

## The canonical release document

The Python Tool [@zack/json-transform@0.1.2](https://agentpackagemanager.com/tools/849fa5c9-b1c2-40f2-9152-27d5f503d3a4/v0.1.2/overview) has this release document. Its single `any` artifact is part of a logical release, even though the Tool declares no Python distribution dependencies:

```json title="Python Tool release: @zack/json-transform@0.1.2"
{
  "type": "agentpm.package.release.v1",
  "kind": "tool",
  "name": "@zack/json-transform",
  "version": "0.1.2",
  "manifestDigest": "sha256:341366fca18bfc89cff7e45422a75f8ca34973c07dcece8410f3c3934dacfafc",
  "artifacts": [
    {
      "target": "any",
      "format": "tar.gz",
      "digest": "sha256:f9988f1c7a7d1b7f55843b6f95a459877baca250a0fb9b6c04f65f3b8e0e6c5f",
      "size": 3521,
      "contentType": "application/gzip"
    }
  ]
}
```

`manifestDigest` binds the logical manifest; `pythonResolutionDigest` binds its
portable Python resolution and is omitted when no resolution exists. The
complete artifact array is sorted by canonical target, with unique targets.
Each descriptor binds the archive digest, byte size, format and content type.

The [release schema](https://github.com/agentpm-dev/cli/blob/main/crates/agentpm-sdk/contracts/package-release-v1.schema.json)
and its shared fixtures define the exact versioned contract. AgentPM generates
the document and its digest; consumers do not author it by hand.

### Release and artifact fields

| Release field             | Required / meaning                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| `type`                    | Required literal `agentpm.package.release.v1`.                                                 |
| `kind`, `name`, `version` | Required package kind, qualified identity and semantic version.                                |
| `manifestDigest`          | Required `sha256:` followed by 64 lowercase hex digits; logical manifest identity.             |
| `pythonResolutionDigest`  | Optional digest in the same form; omit it when no resolution exists, rather than setting null. |
| `artifacts`               | Required nonempty inventory with unique supported targets; canonical target order.             |

| Artifact field          | Required / meaning                                            |
| ----------------------- | ------------------------------------------------------------- |
| `target`                | `any` or one of the four supported concrete targets above.    |
| `digest`                | Full expected archive SHA-256 with `sha256:` prefix.          |
| `size`                  | Positive integer byte count within JSON's safe integer range. |
| `contentType`, `format` | `application/gzip` and `tar.gz`.                              |

The generated root `agentpm-artifact.json` inside each release artifact records only its target and format. This is separate from the external build descriptor consumed by `publish --build`.

## Single-archive packages

The **Agent Package** [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) uses a single archive. It has no equivalent `agentpm.package.release.v1` document or separate logical release digest.

These are selected fields from its [Health API](package-health-api) response, **not a file inside the archive**:

```json title="Single-archive Agent Package: selected Health API fields"
{
  "kind": "agent",
  "name": "@zack/devwork-copilot",
  "version": "0.1.11",
  "artifacts": [
    {
      "target": "legacy",
      "digest": "sha256:cbe7f0d3bab5641605f54aa5f79768c276e9f2ab2e6468a0ac8710020114a082",
      "size_bytes": 3505,
      "format": "tar.gz"
    }
  ]
}
```

The API uses `target: "legacy"` for the single-archive representation; the website labels this Agent Package's artifact **Single archive**. Node Tools use this same packaging form. Here the archive digest identifies the downloaded bytes; the Python example instead has both a logical release digest and its artifact's byte digest.

## Digests and signatures

| Object                   | What it binds                                                            |
| ------------------------ | ------------------------------------------------------------------------ |
| Artifact SHA-256         | Exact bytes of one target archive                                        |
| Manifest digest          | Logical package manifest                                                 |
| Python resolution digest | Exact portable distribution versions, markers and digest sets            |
| Release digest           | Canonical release document and therefore its complete artifact inventory |
| Author signature         | Publisher's signed package/release identity                              |
| Registry attestation     | Registry's signed record of the stored package/release                   |

New release-level cryptographic JSON uses **RFC 8785 JSON Canonicalization Scheme
(JCS)**: UTF-8, deterministic object-key ordering and number serialization, with
no insignificant whitespace. JCS preserves array order, so AgentPM sorts set-like
arrays before canonicalizing. The release digest is SHA-256 of those canonical
bytes. New timestamps use normalized UTC RFC3339 `Z`. Historical signature types
retain their original serialization; reserializing them with JCS would change
the bytes they actually signed.

Release-level author statements are `agentpm.package.signature.v2`; Registry
attestations are `agentpm.registry.attestation.v3`. One signature/attestation
covers the entire release, including every target artifact, through the release
digest. Legacy publications use author `agentpm.package.signature.v1` and Registry
`agentpm.registry.attestation.v2`; supported historical labels remain verifiable.
Statement versions and package versions are separate concepts.

A registry attestation proves provenance/integrity, not that a Tool is safe or
that it passed dependency vulnerability analysis. Malware scans are asynchronous;
see [scanning](/docs/v0.2/security/malware-scanning).

### Statement fields and versions

| Format                                     | Identity fields                      | Additional bound fields                                                          |
| ------------------------------------------ | ------------------------------------ | -------------------------------------------------------------------------------- |
| Author `agentpm.package.signature.v2`      | `kind`, qualified `name`, `version`  | `releaseDigest`, normalized `createdAt`.                                         |
| Registry `agentpm.registry.attestation.v3` | `kind`, qualified `name`, `version`  | `releaseDigest`, normalized `storedAt`, `publishedByAccountId`, `registryKeyId`. |
| Single-archive author v1 / Registry v2     | Historical package/artifact identity | Retain their historical statement shape and serialization.                       |

The same published Python Tool has this release-bound author statement:

```json title="Author statement: @zack/json-transform@0.1.2"
{
  "kind": "tool",
  "name": "@zack/json-transform",
  "type": "agentpm.package.signature.v2",
  "version": "0.1.2",
  "createdAt": "2026-12-10T02:51:05.958228Z",
  "releaseDigest": "sha256:d0fa4259e030a80f55a2a560c8eef7feb9c35fa51669996c6d67cb5560e3447b"
}
```

Signatures use Ed25519 and canonical base64-encoded public keys/signatures (32-byte public keys and 64-byte signatures). A publication request accepts at most 16 author signatures; required namespace signing policy needs at least one valid authorized signer. A valid signature must bind the exact kind, qualified name, version and release digest. The normal CLI signs using a local encrypted private key; the Registry receives the public key/statement/signature, not that private key. See [key handling](/docs/v0.2/security/signing#local-key-management).

## What install verifies

```bash
agentpm install @your-namespace/example-tool@1.0.0 \
  --require-signature --require-attestation
```

For a new-format release, the client:

1. Resolves its logical version and verifies the release digest and provenance.
2. Validates the exact-target descriptor, falling back to `any` only when no
   exact artifact exists, and checks membership in the verified release.
3. Downloads only the selected archive, then checks its SHA-256 and size before
   safe extraction.
4. Installs applicable locked Python distributions into a managed environment
   using compatible wheels and recorded hashes, then finalizes installation.

A compatible newer version is never silently substituted for an exact or locked
version. Incompatible targets report both the consumer and available targets.
SDK loading/calling uses the installed result; it does not select another
artifact or provision a missing runtime.

Release-level provenance is verified during normal installation. Namespace
required-signing policy requires at least one valid authorized author signature;
`--require-signature` applies that requirement even when policy is optional/off.
`--require-attestation` requires an actual cryptographically valid Registry
signature for **legacy and new-format** packages. A badge or boolean is not proof.

## Trust and key rotation

The official CLI pins the public root for
`https://api.agentpackagemanager.com`. It authenticates the Registry's
`agentpm.registry.keyset.v1` response from `/v1/registry/signing-keys` with that
root before trusting routine attestation keys. Key IDs select full public keys
from the authenticated set; short display fingerprints are not trust anchors.
Unknown keys, invalid signatures and expired/untrusted key sets fail verification.
Only a verified, unexpired cached key set can be reused.

Routine Registry signing-key rotation retains retired keys in the root-signed
set so historical releases remain verifiable. Root rotation is a separate
bootstrap operation that may require an updated CLI trust ring. Custom Registry
trust is not established by accepting whatever key appears beside a signature.
Ordinary author-key revocation blocks new publication but preserves signatures
accepted while the signer was authorized; the Security page shows current
revocation status separately.

### Authenticated key-set shape

```http title="Read the Registry's signed key inventory"
GET /v1/registry/signing-keys
```

| Envelope field         | Meaning                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `statement`            | `agentpm.registry.keyset.v1`, Registry origin, `issuedAt`, `expiresAt` and `keys`. |
| `rootKeyId`            | Selects an already trusted root for that Registry origin.                          |
| `algo`, `signatureB64` | `ed25519` and the root signature over the canonical statement.                     |

Each key entry has `keyId`, `algo: "ed25519"`, `publicKeyB64`, `createdAt` and `activatedAt`; `retiredAt` is present for a retired key and otherwise omitted. The inventory is bounded to 128 unique key IDs and a 256 KiB response. A consumer checks the root signature, exact Registry origin, issuance/expiry and applicable key history before accepting an attestation. Merely fetching this endpoint is not verification.

## Portable and local state

`agent.lock` keeps one logical entry such as
`tool:@your-namespace/example-tool@1.0.0`. Its `integrity` is the 64-character
lowercase **release** SHA-256 for a new release; legacy entries retain their
archive digest. It contains the portable Python resolution when applicable.
Neither a target-qualified key nor the selected artifact/interpreter belongs
in the portable lock. v2/v3 locks remain supported; v4 represents the newer
capabilities, and unsupported future versions fail instead of being rewritten.

Selected target/artifact markers, extracted payloads and runtime fingerprints
live under `.agentpm/`; caches are also machine-local. Keep `.agentpm/` out of
source control and use `agentpm install` on each consumer. Use CLI commands to
update installed dependencies rather than editing generated locks or markers.

## Advanced publishing and storage

:::details[Build fan-in, finalization and archive limits]

`agentpm package` creates an archive plus a provider-neutral build descriptor.
Collect native build bundles and use one `publish --build` fan-in, as described
in [CI publishing](/docs/v0.2/workflows/publish-from-ci). Normal local publishing remains available.
A client can retry finalization with the same completed inventory without creating another version.

The Registry stores canonical `release.json` alongside separate immutable target
objects under its configured final-object prefix. Staging objects are temporary;
an object merely existing in storage does not mean its release was committed.
Finalization verifies stored bytes and atomically exposes the complete version.
Basic authors do not need to configure storage keys or upload objects manually.

### Upload and archive bounds

The Registry returns active upload limits during publication; authors should not assume one fixed deployment policy. The current default per-artifact and aggregate release limits are each 1,000,000,000 bytes. Finalization checks the stored object's actual size and digest against its reservation and complete release inventory.

| Structural check   | Current contract                                                                                                             |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Container          | Gzip-compressed tar; valid root `agent.json`.                                                                                |
| Member count       | At most 15,000 tar members.                                                                                                  |
| Paths              | No absolute paths or parent-traversal components; generated metadata uses canonical root names.                              |
| Embedded archives  | `.zip`, `.whl`, `.7z`, `.rar`, `.tar`, `.tgz` and `.tar.gz` members are blocked.                                             |
| Generated metadata | Bounded regular files; duplicate metadata members and inconsistent release/target/resolution metadata fail.                  |
| Python resolution  | At most 2 MiB; matches the manifest and reservation. The complete resolve response has a separate 8 MiB compact-JSON budget. |

Source/payload classification and explicit file-collection rules are documented in [Python dependencies](python-dependencies#tool-payload-compatibility). Structural acceptance, signed provenance and asynchronous malware scanning are different checks; none alone certifies runtime safety.

:::

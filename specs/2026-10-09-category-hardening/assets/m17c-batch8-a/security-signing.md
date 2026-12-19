# Signing and verification

A cryptographic signature lets a verifier check that specific data was signed with a particular key and has not been changed since it was signed. AgentPM uses signatures to help establish the origin and integrity of published releases. Signing is not a review of package behavior.

## Key concepts

| Evidence | Who produces it | What it establishes when verified |
| --- | --- | --- |
| Author signature | The publisher, with an Ed25519 private key | The release was signed using a key authorized for its namespace at publication. |
| Registry attestation | The Registry, with its own signing key | The Registry signed a matching statement about the accepted release. |
| Local verification | Your AgentPM CLI | The required evidence and relevant integrity checks succeeded for the installation. |

A key pair contains a private key used for signing and a public key used for verification. Keep the private key secret. Register only the public key. Your [Personal Access Token](/docs/v0.2/security/pats) authorizes Registry operations; it is not the signing key.

## Namespace signing policy

In your profile, open the namespace's management controls to set its signing mode.

| Mode | Requirement |
| --- | --- |
| Off | Author signatures are not required. |
| Optional | Author signatures are not required. |
| Required | At least one valid registered author signature is required. |

Even where author signing is not required, an explicitly supplied signature must be valid. An attempt using signing that fails is not an unsigned successful publication. The key must be registered and active in the particular Registry environment and namespace.

## CLI workflows

The following workflow is intended for a package you own and a namespace where you have permission to register signers and publish. Use an unpublished version. See [Publish your first package](/docs/v0.2/workflows/publish) for preparation and prerequisites.

The `keys generate`, `keys list` and `keys export` commands run locally without an AgentPM login. Adding or revoking a namespace signer, and publishing a release, require CLI authentication. Use `agentpm login` or supply a [Personal Access Token](/docs/v0.2/security/pats); you also need the appropriate namespace permissions.

### Local key management

Generate a passphrase-encrypted Ed25519 key pair using the CLI.

```bash
agentpm keys generate --label "Release signing key"
agentpm keys list
```

The generation command asks you to enter a passphrase twice, then prints a key ID (`id:`) and a file location (`stored at:`). That location is an encrypted JSON file in your local AgentPM data directory. The private key itself is not printed.

Leave the file in place. When you publish with `--sign --key-id KEY_ID`, the CLI reads it and asks for its passphrase. Keep the file, any backup and the passphrase private; do not include them in your package or source control.

Choose the key ID printed by the CLI. Replace KEY_ID in the commands below with that value. Export the public key, not the encrypted private key:

```bash
agentpm keys export --key-id KEY_ID --out pub.txt
```

This writes the selected key's public key to `pub.txt` in your current directory as Base64 text. The file contains no private key or passphrase and can be shared publicly. You'll use it to register the public key with your namespace in the next step; exporting alone does not register it.

The displayed key ID is a short fingerprint for selection, not the entire key that is verified.

### Namespace signer management

Replace YOUR_NAMESPACE with the namespace you manage.

```bash
agentpm namespace add-signer --namespace YOUR_NAMESPACE --label "Release signing key" --pubkey pub.txt
```

The namespace maintains its list of authorized signers. Registration is performed through the CLI; existing signers can be inspected and revoked from namespace management on the website.

## End-to-end author-sign flow (example)

With your package prepared and the public key registered, run from its source directory:

```bash
agentpm publish --namespace YOUR_NAMESPACE --sign --key-id KEY_ID
```

The CLI prompts for the key passphrase. If a namespace requires signatures, missing author signing causes rejection. An unregistered or inactive signer also causes a signed publish to fail. Inspect publication status before retrying a failed or ambiguous response. Signatures cannot be added to an existing published version; publish a new version if you need to sign an unsigned package.

Open the exact published release's [Health & Security information](/docs/v0.2/security/package-health) and verify it using the consumer workflow below.

## What gets signed

For a single-archive release, signatures bind package identity, version and the archive digest. A digest is a fingerprint calculated from the bytes. For a Python Tool release, the release digest binds the identity, manifest, recorded Python resolution and complete target-artifact inventory. One release can have multiple files for different platforms, and this scope matters even when a consumer downloads only the appropriate artifact.

Python Tool publication requires successful Registry attestation before the release is published. Historical single-archive releases may lack Registry attestation; absence cannot satisfy an attestation requirement. Existing historical signatures are retained and verified in their original format rather than rewriting the release. See [Release integrity](/docs/v0.2/reference/release-integrity) for the precise statement, digest, keyset and compatibility contracts.

## Verify during installation

For the exact Agent Package inspected in [Package Health](/docs/v0.2/security/package-health#example-evidence-available), run from a new project directory with CLI 0.1.48 or later, Python 3.11+ and Node.js 20+:

```bash
agentpm install @zack/devwork-copilot@0.1.11 --require-signature --require-attestation
```

- The signature requirement checks at least one valid author signature using the recorded publish-time signer information. Namespace-required signing is enforced even without the optional flag.
- The attestation requirement verifies the Registry signature, using an authenticated, unexpired key list verified against the CLI's trusted root. Missing or invalid required evidence fails the installation rather than relying on a badge.

The two requirements are independent. Do not use this command for Templates: the current Template-generation command lacks these verification options. See [Package Health](/docs/v0.2/security/package-health) for how to interpret evidence and its limits.

## Best practices

Use distinct keys for release environments and machines where appropriate, protect private keys with passphrases, register only intended signing keys, and revoke unused or compromised keys. To revoke a signer, use its Registry signer ID (not the local short key fingerprint) in namespace management or the CLI:

```bash
agentpm namespace revoke-signer --namespace YOUR_NAMESPACE --signer-id SIGNER_UUID
```

Ordinary revocation prevents future signing authorization, but does not erase valid signatures accepted while that key was authorized. If you suspect compromise, separately investigate affected releases and withdraw or replace them as appropriate.

For automated publication see [Publish from CI](/docs/v0.2/workflows/publish-from-ci): use the encrypted author key file and a separately supplied passphrase, not raw private-key material. Require the evidence appropriate to your consumer policy, and still inspect code, dependencies, scan evidence and runtime behavior.

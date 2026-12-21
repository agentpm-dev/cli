# agentpm keys

Manage local author signing keys without contacting the Registry.

## Synopsis

```text
agentpm keys [OPTIONS] <COMMAND>
```

## Subcommands

| Subcommand | Description                                            |
| ---------- | ------------------------------------------------------ |
| `generate` | Create a passphrase-encrypted local Ed25519 key pair.  |
| `list`     | List local key identifiers, labels and creation times. |
| `export`   | Export only a selected public key.                     |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## agentpm keys generate

Create a passphrase-encrypted local Ed25519 key pair.

### Synopsis

```text
agentpm keys generate [OPTIONS] --label <LABEL>
```

### Options

| Option    | Value | Default | Description                     |
| --------- | ----- | ------- | ------------------------------- |
| `--label` | LABEL | None    | Required. Friendly local label. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

```bash
agentpm keys generate --label "My laptop"
```

### Behavior and output

Prompts for a passphrase twice and creates an Ed25519 key pair locally. Prints `id:` and `stored at:` for a local JSON key file; the private key is encrypted and is not printed. Keep the encrypted file in place for signing and protect its passphrase separately. The ID is fingerprint-derived from the public key, not the Registry signer UUID.

## agentpm keys list

List local key identifiers, labels and creation times.

### Synopsis

```text
agentpm keys list [OPTIONS]
```

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

```bash
agentpm keys list
```

### Behavior and output

Lists key ID, label and creation time, ordered by creation time then label. Prints `(no keys)` for an empty store and skips unreadable key records. It does not list Registry registrations.

## agentpm keys export

Export only a selected public key.

### Synopsis

```text
agentpm keys export [OPTIONS] --key-id <KEY_ID>
```

### Options

| Option     | Value  | Default | Description                                            |
| ---------- | ------ | ------- | ------------------------------------------------------ |
| `--key-id` | KEY_ID | None    | Required. Existing local key ID returned by keys list. |
| `--out`    | Path   | stdout  | Output file (defaults to stdout if omitted)            |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

Using an ID returned by `keys list`:

```bash
agentpm keys export --key-id LOCAL_KEY_ID --out pub.txt
```

### Behavior and output

Exports the public key only, as raw 32-byte Base64 plus a newline, to `--out` or stdout. This does not decrypt/export the private key or register the public key with a namespace. Use [namespace add-signer](/docs/v0.2/reference/cli/namespace#agentpm-namespace-add-signer) to register it.

## Errors and exit status

| Exit status | Meaning                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| 0           | Local operation completed, including an empty key list.                    |
| 1           | Empty/mismatched passphrase, unknown/unreadable key or filesystem failure. |
| 2           | Invalid usage or missing required flag.                                    |

An unknown export ID suggests `agentpm keys list`; it does not print private paths or key material.

## Related reference

- [Signing and verification](/docs/v0.2/security/signing)
- [Publish from CI](/docs/v0.2/workflows/publish-from-ci)
- [agentpm namespace](/docs/v0.2/reference/cli/namespace)

# agentpm namespace

Manage author signer registrations for namespaces you control.

## Synopsis

```text
agentpm namespace [OPTIONS] <COMMAND>
```

## Subcommands

| Subcommand      | Description                              |
| --------------- | ---------------------------------------- |
| `add-signer`    | Register a public key with a namespace.  |
| `revoke-signer` | Deactivate an existing namespace signer. |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

## agentpm namespace add-signer

Register a public key with a namespace.

### Synopsis

```text
agentpm namespace add-signer [OPTIONS] --namespace <NAMESPACE> --label <LABEL>
```

### Options

| Option        | Value     | Default | Description                                                                                     |
| ------------- | --------- | ------- | ----------------------------------------------------------------------------------------------- |
| `--namespace` | NAMESPACE | None    | Required. Bare namespace handle.                                                                |
| `--label`     | LABEL     | None    | Required. Display label for the registered signer.                                              |
| `--pubkey`    | Path      | stdin   | Path to a file containing the public key (SSH, PEM, or raw base64). If omitted, read from stdin |
| `--token`     | PAT       | None    | Personal Access Token (overrides env/file)                                                      |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

Replace `your-handle` with your namespace and supply the [exported public-key file](/docs/v0.2/reference/cli/keys#agentpm-keys-export):

```bash
agentpm namespace add-signer --namespace your-handle --label "My laptop" --pubkey pub.txt
```

### Behavior and output

`--namespace` is the bare namespace handle. `--pubkey` reads a public key file; omitted, it reads stdin to EOF. Supported public-key representations include raw Base64 and accepted SSH/PEM forms. Register only the public key. The namespace owner/admin role is checked by the Registry; a PAT alone does not grant that role.

## agentpm namespace revoke-signer

Deactivate an existing namespace signer.

### Synopsis

```text
agentpm namespace revoke-signer [OPTIONS] --namespace <NAMESPACE> --signer-id <UUID>
```

### Options

| Option        | Value     | Default | Description                                           |
| ------------- | --------- | ------- | ----------------------------------------------------- |
| `--namespace` | NAMESPACE | None    | Required. Bare namespace handle.                      |
| `--signer-id` | UUID      | None    | Required. Registry signer UUID, not the local key ID. |
| `--token`     | PAT       | None    | Personal Access Token (overrides env/file)            |

See [global CLI options](/docs/v0.2/reference/cli#global-options-and-help).

### Examples

In [your profile](/profile#namespaces), open **Manage** for your namespace, then find **Signing keys**. Copy the **Signer ID** beneath the key's label; this is the Registry signer UUID:

```bash
agentpm namespace revoke-signer --namespace your-handle --signer-id 00000000-0000-0000-0000-000000000000
```

The all-zero UUID is illustrative; replace it with the actual registration ID before executing.

### Behavior and output

Deactivates a registered signer by its Registry UUID, not its local key fingerprint. It does not delete the local key or rewrite an existing published release. Historical verification uses the signer authorization applicable to publication, as described in [Signing and verification](/docs/v0.2/security/signing).

## Authentication and output

Both operations resolve explicit `--token`, `AGENTPM_TOKEN`, then saved login. Without a token they print the not-authenticated message and return `0` without making a Registry change. Successful registration/revocation prints a confirmation. Registry rejection, role failures, unknown signer and network/filesystem failures exit `1`; invalid parser usage exits `2`.

These commands do not create namespaces, configure billing or alter signing policy. In your profile, manage namespace settings and review registered signers. See [Namespaces and access](/docs/v0.2/security/namespaces) for roles and [Signing and verification](/docs/v0.2/security/signing) for the full workflow.

## Errors and exit status

| Exit status | Meaning                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------- |
| 0           | Registration/revocation completed, or no-token informational result without a Registry change. |
| 1           | Rejected credentials, namespace role failure, unknown signer, network or filesystem failure.   |
| 2           | Invalid parser usage or missing required flag.                                                 |

## Related reference

- [agentpm keys](/docs/v0.2/reference/cli/keys)
- [agentpm login](/docs/v0.2/reference/cli/login)
- [Personal Access Tokens](/docs/v0.2/security/pats)

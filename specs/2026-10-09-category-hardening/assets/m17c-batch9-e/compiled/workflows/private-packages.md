# Private packages

Public packages are discoverable and installable by anyone. A **private package** belongs to a **private namespace**, so only authorized people can browse, publish or install its releases.

A **namespace** is a publisher-owned grouping of packages. In AgentPM, visibility belongs to the **namespace**, not to individual packages: a package published into a private namespace is private. You don't turn one package private by changing a flag on its `agent.json`.

Private namespaces are **not part of the free public publishing tier**. If you're deciding whether to use one, read the access/pricing summary below before creating it.

## Pricing and the private trial

| What you need | Access model |
|---|---|
| Public packages in public namespaces | Public discovery, publishing and installation remain free |
| Private personal namespace | Namespace owner has Pro or Team, a qualifying grant, or an eligible trial |
| Private organization namespace shared with teammates | Namespace owner has Team or a qualifying grant; teammates receive namespace roles |

An eligible account may start a **14-day trial** when creating its first **private personal namespace**. This is not an automatic trial for every private organization or an unlimited free private tier. Check the actual trial end date in your account and current [Pricing](https://agentpackagemanager.com/pricing) information before relying on ongoing private access.

After the trial expires, the namespace owner needs an eligible plan or grant to continue private publishing and installation. The namespace stays private. See [Namespaces](/docs/v0.2/security/namespaces) for billing-state and permission details.

## 1. Create or select the correct namespace

[Sign in to AgentPM](/signIn). Before creating a private namespace, open [Profile → Billing](/profile#billing) and activate **Pro or Team** for personal use, or **Team** for an organization, unless you already have a qualifying grant. If you're eligible for the first private personal namespace trial, you can create that namespace without choosing a paid plan first; organization namespaces have no free trial.

Then open [Profile → Namespaces](/profile#namespaces). Choose **Create namespace**, enter a handle and set **Visibility: Private**. Use **Kind: User** for a personal namespace or **Kind: Org** for an organization.

- For a personal private package, create or select an eligible **private user namespace**.
- For a team that shares private packages, create or select an authorized **private organization namespace** and manage its members.

Namespace visibility is fixed at creation. To use a different visibility, create a new namespace with that setting and publish there.

User namespaces have one owner; organization namespaces support member roles. Those roles control who can publish, manage members and perform other actions. For the full permission matrix, use [Namespaces](/docs/v0.2/security/namespaces).

## 2. Authenticate and verify your identity

Authenticate with [`agentpm login`](/docs/v0.2/reference/cli/login) or a personal access token (PAT).

```bash
agentpm login
agentpm whoami
```

Use the interactive device flow for local development, or an appropriately scoped `AGENTPM_TOKEN` secret in headless/CI environments. Your token must identify a user who is allowed to access the intended namespace; **being logged in is not sufficient if the user lacks authorization**.

Do not commit tokens to source, generated files, `agent.lock` or package READMEs. Consult [PATs](/docs/v0.2/security/pats) for scopes, secure storage and revocation.

## 3. Publish to a private namespace

From the source directory of a valid authored package, validate it first and select the private namespace explicitly:

```bash
agentpm lint --strict
agentpm publish --dry-run --namespace your-private-handle
```

Once you are ready to create an actual immutable release:

```bash
agentpm publish --namespace your-private-handle
```

Replace `your-private-handle` with your namespace handle. The second command uploads the version into that private namespace. The Registry checks your publishing permission and the owner's private entitlement. Your namespace's signing policy also applies.

The shared kind-neutral procedure is in [Publish your first package](/docs/v0.2/workflows/publish).

## 4. Install as an authorized consumer

An authorized teammate or account should authenticate locally:

```bash
agentpm login
agentpm whoami
agentpm install @your-private-handle/your-package@0.1.0
```

The package identity in this snippet is **illustrative**, not a claimed published release. Use a real package name and version accessible to your account.

For a private Template, use `agentpm new` rather than `agentpm install`, with the same visibility and authorization requirements. For an organization namespace, private access uses the owner's entitlement. Teammates need an authorized namespace role; they do not each need their own paid plan.

**An `agent.lock` file doesn't grant private-package access.** Even if someone has an exact version and integrity hash, a fresh private download still requires successful authentication and authorization. Likewise, a shared private Registry URL is not permission to see the underlying release.

## 5. Keep private boundaries private

Private namespace and package pages are not public search results for unauthorized visitors; anonymous or unauthorized users cannot browse their contents. Sharing a public Agent Package Card or exposing a lockfile is not an alternate means of granting access.

See [Namespaces](/docs/v0.2/security/namespaces) and [PATs](/docs/v0.2/security/pats) for the exact access model. For cryptographic checks and runtime trust, see [Package health](/docs/v0.2/security/package-health).

## Next

If you want to publish public packages without paid private features, follow [Publish your first package](/docs/v0.2/workflows/publish). If a teammate is ready to use an authorized private release, continue to [Install and update](/docs/v0.2/workflows/install-and-update).

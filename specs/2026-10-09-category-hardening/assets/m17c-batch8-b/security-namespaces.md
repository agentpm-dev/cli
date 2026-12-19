# Namespaces and access

A namespace groups packages owned by a publisher or organization. It is the primary Registry access boundary: packages inherit the public or private visibility of their namespace. There is no individual package visibility override.

For the actual creation, publication and installation steps, follow [Private packages](/docs/v0.2/workflows/private-packages).

## Namespace kinds

- **User namespaces** have a single owning account, may be public or private and do not support additional members. An account can have multiple user namespaces.
- **Organization namespaces** support collaboration through owner, admin and member roles. They may be public or private.

## Public vs private namespaces

Public namespaces and packages are discoverable and their packages can be installed without signing in. Publishing or managing a namespace requires authentication. Private namespaces and packages are visible and accessible only to authorized users; a private package cannot be made public independently of its namespace.

Visibility is chosen at creation and cannot be changed through the website or API. If you need a different visibility, create a new namespace and publish there. Be intentional about which code and data you distribute publicly.

## Org roles and permissions

A role governs what an account can do within an organization namespace. Private installation and publication also depend on the namespace entitlement. A publishing PAT must have the appropriate scope.

| Capability | Owner | Admin | Member |
| --- | --- | --- | --- |
| View and search private namespace packages | Yes | Yes | Yes |
| Install private packages | Yes | Yes | Yes |
| Publish package versions | Yes | Yes | Yes |
| Yank package versions | Yes | Yes | No |
| Change display metadata | Yes | Yes | No |
| Set signing policy; register or revoke signers | Yes | Yes | No |
| Manage members | Yes | Yes | No |
| Manage billing or plan | Yes | No | No |

The last organization owner cannot be removed or demoted. See [Signing and verification](/docs/v0.2/security/signing) for namespace signer registration, signing policy and revocation.

## Billing and plan behavior

Your identity, namespace role and applicable entitlement are separate. A role alone does not provide paid private Registry access. For a private organization namespace, entitlement is backed by its owner account; an invited member does not need an individual Team subscription merely to access the namespace.

| Access | Plan or entitlement |
| --- | --- |
| Public user or organization namespace | Free public ecosystem |
| Private user namespace | Pro, Team, qualifying manual grant or eligible active personal trial |
| Private organization namespace | Team or qualifying grant |

An eligible first private user namespace can start a 14-day trial. When that trial expires without an eligible entitlement, private publish and install are blocked. The namespace is not automatically deleted or made public.

A past-due paid subscription blocks private publish and creation of new private namespaces, while private installation remains allowed under the current policy. Canceled or paused subscriptions block private publish and install unless a qualifying manual grant applies.

These billing states do not remove namespace membership or hide existing metadata from authorized users. They are separate from changing a member's role or revoking their credentials. See [Pricing](https://agentpackagemanager.com/pricing) and your account for current plan details.

## Private install flow

The Registry checks your authentication, namespace access and applicable entitlement for private installation.

For local use, authenticate with `agentpm login`. For headless use, supply an appropriate PAT through the secret environment. See [Personal Access Tokens](/docs/v0.2/security/pats) and [Private packages](/docs/v0.2/workflows/private-packages) for steps.

### Lockfiles do not grant access

`agent.lock` records a reproducible selection; it does not grant Registry access. You still need valid authorization for required private Registry requests. Conversely, revoking access does not remotely delete files already in a user's possession. Protect local workspaces and cached artifacts according to your organization's policies.

## Explore and detail pages

Anonymous users and signed-in users without access cannot discover private packages in Explore or view their private namespace or package detail pages. Authorized users can use Explore to search private packages and view the relevant version information, including README and Health & Security.

Private pages are excluded from public indexing; public metadata and sitemaps are generated without using viewer credentials, including when the viewer is signed in. A shared private package link is not an authorization grant. Public pages and each public package-version's canonical Overview URL may be indexed.

For the practical publication and consumer workflow, see [Private packages](/docs/v0.2/workflows/private-packages).

# Share an Agent Package

Share an Agent Package from a project README, a blog post or a discussion by linking to its Registry page. For public Agent Packages, the **Share this Agent Package** control also provides a **Card**: a generated PNG image linked to the package.

## 1. Open the package you want to share

Open a public Agent Package detail page and choose the version you want to present. For example, [@zack/devwork-copilot@0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview) is the maintainer-assistance Agent Package introduced in [Discover packages](/docs/v0.2/workflows/discover-packages).

Expand **Share this Agent Package**. Choose a Card version, then copy the Markdown, HTML or BBCode snippet for your destination. **Preview PNG image** opens the image separately.

## 2. Choose latest-stable or an exact release

| Share setting | What follows new versions? | Useful for |
|---|---|---|
| **Latest stable** | The image and destination follow the highest eligible published stable version | Project README, general introduction |
| **This release** | The image and destination stay tied to one selected version | Reproducible instructions, changelog, technical report |

The command printed on the image always names the concrete displayed version. Click the Card to open the Registry and use its copyable commands.

## 3. Embed the Markdown Card

This snippet comes from **This release** for Devwork 0.1.11. Paste it into a Markdown README:

```markdown
[![@zack/devwork-copilot - Agent Package Card](https://agentpackagemanager.com/packages/3199cd1c-dfe1-4f08-92a9-fdebef838c86/0.1.11/card.png)](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview)
```

Rendered result:

[![@zack/devwork-copilot - Agent Package Card](https://agentpackagemanager.com/packages/3199cd1c-dfe1-4f08-92a9-fdebef838c86/0.1.11/card.png)](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview)

The image links to [@zack/devwork-copilot, Agent Package, version 0.1.11](https://agentpackagemanager.com/agents/3199cd1c-dfe1-4f08-92a9-fdebef838c86/v0.1.11/overview). It shows the published description, declared Component kinds, installation command and package-level activity. Both the image and its destination are pinned to 0.1.11.

## 4. What the Card does and doesn't prove

Component pills show the kinds directly declared by the Agent Package. They do not describe a verified installed dependency graph. Installs and stars are package-wide totals.

**Signed** indicates a recorded signature for the selected version; it does not mean the reader independently verified it. A declared APDS standard is also distinct from a conformance result. Open the selected version's **Health & Security** tab to inspect the available evidence.

The Card is a sharing image, not an interactive agent interface or an A2A protocol Agent Card.

## 5. Embedded images may lag behind

Public Cards update when fetched from AgentPM. External image proxies, such as GitHub's Camo proxy for README images, may retain older copies. Treat an embedded Card as eventually current rather than a live status display.

Cards require anonymously accessible, published versions. Being signed in as a private namespace owner does not make a private Card available. Previously public images may remain in external caches after a version is withdrawn.

## Package link previews

Sharing a detail link can also show a preview for its selected version. Components and Templates have previews labeled for their own kind. Search engines may use a simpler thumbnail centered on the package identity; they decide whether to show it. These previews do not grant access to private packages.

## Next

To publish your own package, follow [Publish your first package](/docs/v0.2/workflows/publish). For private package sharing, see [Private packages](/docs/v0.2/workflows/private-packages).

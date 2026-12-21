# Deploy an AgentPM application

Ship your application with its SDK, the AgentPM CLI, compatible interpreters and installed packages. This example is a Node application calling the published [@zack/json-transform@0.1.2](/tools/849fa5c9-b1c2-40f2-9152-27d5f503d3a4/v0.1.2/overview) Python **Tool**. It extracts Ada's name without a model, account or credential.

This page deploys a consumer. To distribute a package version, see [Publish from CI](/docs/v0.2/workflows/publish-from-ci).

## 1. Choose a supported runtime target

Use **Linux x86-64 with glibc 2.39 or newer** for this CLI release. The example pins a Debian Trixie Node image by its amd64 digest and installs Python 3.13 from Debian. It uses CLI **0.1.48** and Node SDK **0.1.18**.

Alpine/musl and Linux arm64 are not supported CLI targets. An amd64 image on Apple Silicon additionally depends on Docker's emulation; a base image supporting arm64 does not make the CLI an arm64 executable. Validate your deployment on native Linux x86-64. Emulation can fail during Registry TLS or dependency-engine startup even when the native macOS CLI works.

Python compatibility also depends on the Tool's dependency wheels. This JSON Tool has no third-party Python dependencies, so it needs no wheel environment. For Tools that declare dependencies, choose an interpreter and platform covered by their locked wheels; AgentPM does not compile source distributions. See [Python dependencies](/docs/v0.2/reference/python-dependencies).

## 2. Prepare the application and locks

Create an empty directory and save the files below with the displayed names. The local Agent Package declaration selects the Tool; the application invokes that Tool directly through the SDK, without Harness or a Loop.

**agent.json**

File: `agent.json` · SHA-256: `edbbc81bf3f65d0f7d6d09e0d07f7c1b29f735a6f7eae87134dea071982c00e5`

```json
{
  "$schema": "https://raw.githubusercontent.com/agentpm-dev/cli/refs/tags/apds-v1.0.0/standards/agentpm/1.0.0/manifest.schema.json",
  "standard": {
    "id": "agentpm",
    "version": "1.0.0"
  },
  "kind": "agent",
  "name": "container-json-app",
  "version": "0.1.0",
  "description": "Node application consuming a Python JSON Tool.",
  "tools": [
    {
      "name": "@zack/json-transform",
      "version": "0.1.2"
    }
  ],
  "readme": "readme.md"
}
```

**readme.md**

File: `readme.md` · SHA-256: `b5ff7f4c69f4631268318d1940a6c2fbbc2f9640929f6233052c2713f89dc0cb`

```text
# Container JSON app

A Node SDK application that invokes the published Python JSON Tool.
```

**package.json**

File: `package.json` · SHA-256: `d1444340c49ca618fbb5f3bf155f6c0320a350fc1dada7e46dc74d25773c7576`

```json
{
  "name": "container-json-app",
  "private": true,
  "type": "module",
  "dependencies": {
    "@agentpm/sdk": "0.1.18"
  }
}
```

**app.mjs**

File: `app.mjs` · SHA-256: `56d3a8e1a45e01aee5ea4baac43c76fb201341fbc1d516f20182d147ad8ccf61`

```javascript
import assert from "node:assert/strict";
import { load } from "@agentpm/sdk";

const transform = await load("@zack/json-transform@0.1.2");
const output = await transform({
  input: { user: { name: "Ada", role: "admin" } },
  operations: [{ op: "pluck", path: "user.name", as: "name" }],
});
assert.equal(output.ok, true);
assert.deepEqual(output.result, { name: "Ada" });
console.log(JSON.stringify(output, null, 2));
```

These locks were generated with `agentpm install` and `npm install --package-lock-only --ignore-scripts` against those declarations. Use the complete files for this exact example. For your own application, generate and review locks from your own declarations.

**agent.lock**

File: `agent.lock` · SHA-256: `772ba56b0e848674fb78ac6a3a41075092fecc4eee3b6e065abe6705cc422841`

```json
{
  "generated": "2026-12-18T18:24:17.606002Z",
  "lockfile_version": 4,
  "packages": {
    "tool:@zack/json-transform@0.1.2": {
      "integrity": "d0fa4259e030a80f55a2a560c8eef7feb9c35fa51669996c6d67cb5560e3447b",
      "kind": "tool",
      "name": "@zack/json-transform",
      "standard": {
        "id": "agentpm",
        "version": "1.0.0"
      },
      "standard_origin": "declared",
      "version": "0.1.2"
    }
  },
  "roots": {
    "local:agent": {
      "name": "container-json-app",
      "standard": {
        "id": "agentpm",
        "version": "1.0.0"
      },
      "standard_origin": "declared",
      "tools": [
        "tool:@zack/json-transform@0.1.2"
      ],
      "version": "0.1.0"
    }
  }
}
```

**package-lock.json**

File: `package-lock.json` · SHA-256: `d38d732ed53310125942a87c596d36d3d6569920add74b652503fba55be41834`

```json
{
  "name": "container-json-app",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "container-json-app",
      "dependencies": {
        "@agentpm/sdk": "0.1.18"
      }
    },
    "node_modules/@agentpm/sdk": {
      "version": "0.1.18",
      "resolved": "https://registry.npmjs.org/@agentpm/sdk/-/sdk-0.1.18.tgz",
      "integrity": "sha512-NrM0gX8orVAE6Sn7dVbXGul5xUp/sCMt6XqQErUXleCZE08Gt6DbIgt4mko+1+BG+/iAVXypiHvPbaEpQfGlCQ==",
      "license": "MIT",
      "engines": {
        "node": ">=20"
      },
      "peerDependencies": {
        "@langchain/core": ">=0.2.0"
      },
      "peerDependenciesMeta": {
        "@langchain/core": {
          "optional": true
        }
      }
    }
  }
}
```

`agent.lock` records the logical graph, not a portable virtual environment. Rebuild installed state inside the image instead of copying your workstation's `.agentpm/`, `node_modules/` or Python environment.

## 3. Build the runtime image

Save this as `dockerfile` (lowercase). The archive checksum is pinned to the selected CLI release and checked before extraction. Installation runs as the same unprivileged user as the application.

**dockerfile**

File: `dockerfile` · SHA-256: `e958c3fdf1dda51206f32b3e455ac79a485864eecc6affe6c9f431ff658177d5`

```dockerfile
FROM node:22.22.2-trixie-slim@sha256:961a65354946a04bbf2bfb3a1b25b53638a0e1fdb07ff56689955b9788400903

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl python3 \
    && rm -rf /var/lib/apt/lists/*
# Verify the exact released Linux archive before extracting its executable.
RUN curl --fail --location --retry 3 \
      https://github.com/agentpm-dev/cli/releases/download/v0.1.48/agentpm-x86_64-unknown-linux-gnu.tar.gz \
      -o /tmp/agentpm.tar.gz \
    && echo '68c442684515c6f50393da2c3af736c5874a11eac17e00a70eeeebb449f54277  /tmp/agentpm.tar.gz' | sha256sum --check \
    && tar -xzf /tmp/agentpm.tar.gz -C /usr/local/bin agentpm \
    && chmod 755 /usr/local/bin/agentpm \
    && rm /tmp/agentpm.tar.gz

ENV AGENTPM_TELEMETRY=0 AGENTPM_PYTHON=/usr/bin/python3
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY --chown=node:node agent.json agent.lock readme.md app.mjs ./
# Provision using the deployment interpreter and the same user as the app.
RUN agentpm --version && agentpm install --frozen
CMD ["node", "app.mjs"]
```

Save the following as `dockerfile.dockerignore`. Docker uses it for builds with `-f dockerfile`. The allowlist admits only the example's source and locks; credentials, runtime state and caches stay outside the build context.

**dockerfile.dockerignore**

File: `dockerfile.dockerignore` · SHA-256: `ea9c6edab905bb9308897bcfdb4b0d45ce82202ed6fdfd6f7a725490be13e7d6`

```text
*
!dockerfile
!package.json
!package-lock.json
!agent.json
!agent.lock
!readme.md
!app.mjs
```

```bash
docker build --platform linux/amd64 -f dockerfile -t agentpm-json-app .
```

The build downloads the base image, Debian packages, CLI archive, npm SDK and locked Tool artifact. `agentpm install --frozen` still contacts the Registry to validate the selected graph. A build needs access to those services even if an artifact is cached. Managed Python dependencies can additionally download AgentPM's pinned dependency engine and hash-verified wheels. See [networks and preprovisioned hosts](/docs/v0.2/reference/python-dependencies#networks-proxies-and-preprovisioned-hosts).

## 4. Verify before starting the service

Run the example without network access:

```bash
docker run --rm --platform linux/amd64 --network none agentpm-json-app
```

The app checks the returned result and exits nonzero on failure. Its output is:

**app-output.json**

File: `app-output.json` · SHA-256: `9bcc559ab151cc18bb26f2e8f178dc8b41379120d77f55090df54d0cedad6c57`

```json
{
  "applied_operations": [
    "pluck"
  ],
  "ok": true,
  "result": {
    "name": "Ada"
  },
  "validation_errors": []
}
```

This output was captured from the same application through the native macOS CLI. Validate the image and offline result on your native Linux deployment runner too; an emulation failure is not a successful container test.

To inspect a built image's environment:

```bash
docker run --rm --platform linux/amd64 agentpm-json-app sh -c 'agentpm --version && node --version && python3 --version && getconf GNU_LIBC_VERSION'
```

For an application that hosts Harness, also register its host services and inspect preflight before starting a Run. Follow [Run with Harness](/docs/v0.2/run/harness) or the [Node SDK guide](/docs/v0.2/run/node#3-host-harness-from-node).

## 5. Keep secrets out of images and reports

This example needs none. For another application, supply model or service credentials at runtime through your deployment environment or secret store, for example `docker run --rm -e OPENAI_API_KEY your-image`. Do not put them in a Dockerfile, build argument, committed config or lockfile. Private package installation during a build needs a secret mount, not a token copied into an image layer.

Application dependencies and AgentPM-managed Tool environments are separate. Keep `AGENTPM_PYTHON` consistent between installation and execution. Provision any external Knowledge indexes or Memory backend independently; installing a package does not create that infrastructure. Traces and Tool output may contain private content even when known credential fields are filtered.

## 6. Diagnose platform and initialization errors

- **Frozen graph mismatch:** review the declaration and lock; run normal `agentpm install` when you intentionally changed dependencies.
- **Missing interpreter or stale managed environment:** provision using the deployment interpreter, then use `agentpm install --refresh` to repair local state.
- **No compatible wheel:** select a supported interpreter and a compatible published Tool release. Do not substitute an arbitrary dependency-engine version.
- **Apple Silicon install failure:** inspect the actual resolver/CLI error and validate on native Linux x86-64; a resolver version message can also mean its executable failed under emulation.

Continue to [Troubleshooting](/docs/v0.2/run/troubleshooting) for Tool, SDK, Harness and provider diagnostics. [Install reference](/docs/v0.2/reference/cli/install) and [Release integrity](/docs/v0.2/reference/release-integrity) own the detailed target and distribution contracts.

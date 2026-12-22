<!-- header:start -->

# GitHub Reusable Workflow: Deploy chart

<div align="center">
  <img src="../logo.svg" width="60px" align="center" alt="Deploy chart" />
</div>

---

<!-- header:end -->

<!-- jscpd:ignore-start -->

<!-- badges:start -->

[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-publish)](https://github.com/hoverkraft-tech/ci-github-publish/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-publish)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-publish?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-publish?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-publish/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml)

<!-- badges:end -->

<!-- jscpd:ignore-end -->

<!-- jscpd:ignore-start -->

<!-- overview:start -->

## Overview

Reusable workflow: Deploy Helm chart

Builds OCI images, releases a Helm chart and optionally triggers a
follow-up deployment action (for example a repository-dispatch). This
workflow supports multiple deployment types and is designed to be
called via `workflow_call` from other workflows or repositories.

Key features:

- Builds OCI images using a separate reusable workflow.
- Prepares and validates the Helm chart in a dedicated CI job.
- Publishes the unchanged validated artifact in a separate job.
- Supports configurable deployment actions (via `deploy-type` and
  `deploy-parameters`).
- Posts status and uses local actions via a self-checkout when needed.

### Permissions

- **`actions`**: `read`
- **`attestations`**: `write`
- **`contents`**: `read`
- **`deployments`**: `write`
- **`id-token`**: `write`
- **`issues`**: `write`
- **`packages`**: `write`
- **`pull-requests`**: `write`

<!-- overview:end -->

**ProTip:**

Trigger the workflow on `issue_comment` to deploy to a _review-app_ environment on demand with a comment (e.g. `/deploy`).
Trigger the workflow on `workflow_call` to deploy via other workflows.

```yml
on:
  issue_comment:
    types: [created]
  workflow_call:
    inputs:
      tag:
        required: true
        type: string
      environment:
        required: true
        type: string
```

<!-- usage:start -->

## Usage

````yaml
name: Deploy chart
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  deploy-chart:
    uses: hoverkraft-tech/ci-github-publish/.github/workflows/deploy-chart.yml@6e5e8ea10078a0d4361e09c00b1490029b255c20 # 4.0.0
    permissions:
      actions: read
      attestations: write
      contents: read
      deployments: write
      id-token: write
      issues: write
      packages: write
      pull-requests: write
    secrets:
      # Read-only registry password for installing the prepared chart with private images.
      # Defaults to the validation job's read-only GITHUB_TOKEN for GHCR.
      # Publication credentials are not forwarded to chart validation.
      oci-registry-pull-password: ""

      # OCI registry password.
      # This input is required.
      oci-registry-password: ""

      # List of secrets to expose to the build.
      # See https://docs.docker.com/build/ci/github-actions/secrets/.
      build-secrets: ""

      # GitHub App private key to generate a token to be passed to the image build as secret env.
      # See https://github.com/actions/create-github-app-token.
      build-secret-github-app-key: ""

      # GitHub token for deploying.
      # Permissions:
      # - contents: write
      github-token: ""

      # GitHub App private key to generate GitHub token in place of github-token.
      # See https://github.com/actions/create-github-app-token.
      github-app-key: ""
    with:
      # JSON array of runner(s) to use.
      # See https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job.
      #
      # Default: `["ubuntu-latest"]`
      runs-on: '["ubuntu-latest"]'

      # Destination where to deploy given chart.
      # Can be an environment name or an environment name with a dynamic identifier.
      # Example: `review-apps:pr-1234`.
      #
      # This input is required.
      environment: ""

      # Tag to use for the deployment.
      # If not provided, will be set to the current commit SHA.
      tag: ""

      # The URL which respond to deployed application.
      # If not provided, will be set to the environment URL.
      # URL can contains placeholders:
      # - `{{ identifier }}`: will be replaced by the environment identifier.
      # Example: `https://{{ identifier }}.my-application.com`.
      url: ""

      # Type of deployment to perform.
      # Supported values:
      # - [`helm-repository-dispatch`](../../actions/deploy/helm-repository-dispatch/README.md).
      #
      # Default: `helm-repository-dispatch`
      deploy-type: helm-repository-dispatch

      # Inputs to pass to the deployment action.
      # JSON object, depending on the deploy-type.
      # For example, for `helm-repository-dispatch`:
      # ```json
      # {
      # "repository": "my-org/my-repo"
      # }
      # ```
      deploy-parameters: ""

      # OCI registry where to pull and push images and chart.
      # Default: `ghcr.io`
      oci-registry: ghcr.io

      # Username configuration used to log against OCI registries for the image build.
      # Accepts either a single username string (default format) or a JSON object using the same keys as `oci-registry`.
      # Defaults to the repository owner when not set.
      # See https://github.com/docker/login-action#usage.
      oci-registry-username: ""

      # Images to build parameters.
      # See https://github.com/hoverkraft-tech/ci-github-container/blob/main/.github/workflows/docker-build-images.md.
      #
      # This input is required.
      images: ""

      # Additional parameters forwarded to the image build workflow.
      # JSON object using the image build workflow input names as keys.
      # Supported keys:
      # - `lfs`
      # - `build-secret-github-app-token-env`
      # - `build-secret-github-app-client-id`
      # - `build-secret-github-app-owner`
      # - `build-secret-github-app-repositories`
      # - `cache-type`
      # - `buildkitd-config-inline`
      # - `sign`
      # - `attest`
      # Example:
      # ```json
      # {
      # "cache-type": "registry",
      # "sign": false,
      # "buildkitd-config-inline": "[registry.\"my-registry.local:5000\"]\nhttp = true\ninsecure = true"
      # }
      # ```
      #
      # Default: `{}`
      build-parameters: "{}"

      # Chart component in the publication namespace: {owner}/{repository}/charts/{chart-name}.
      # The published root chart keeps the calling repository name.
      #
      # Default: `application`
      chart-name: application

      # Path to the chart to validate and release.
      # See https://github.com/hoverkraft-tech/ci-github-container/blob/main/.github/workflows/helm-chart-ci.md.
      #
      # Default: `charts/application`
      chart-path: charts/application

      # Sign the published Helm chart.
      # See https://github.com/hoverkraft-tech/ci-github-container/blob/main/actions/helm/release-chart/README.md.
      # Requires `id-token: write` on the chart release job when enabled.
      #
      # Default: `true`
      chart-sign: true

      # Define chart values to be filled before validation and publication.
      # See https://github.com/hoverkraft-tech/ci-github-container/blob/main/actions/helm/prepare-chart/README.md.
      # Accept placeholders:
      # - `{{ tag }}`: will be replaced by the tag.
      # - `{{ url }}`: will be replaced by the URL.
      # If "path" starts with "deploy", the chart value will be passed to the deploy action.
      # Example:
      # ```json
      # [
      # { "path": ".image", "image": "application" },
      # { "path": ".application.version", "value": "{{ tag }}" },
      # { "path": "deploy.ingress.hosts[0].host", "value": "{{ url }}" }
      # ]
      # ```
      #
      # Default: `[]`
      chart-values: "[]"

      # GitHub App Client ID to generate GitHub token in place of github-token.
      # See https://github.com/actions/create-github-app-token.
      github-app-client-id: ""
````

<!-- usage:end -->

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**                   | **Description**                                                                                                                                                                                                                                                         | **Required** | **Type**    | **Default**                |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- | -------------------------- |
| **`runs-on`**               | JSON array of runner(s) to use.                                                                                                                                                                                                                                         | **false**    | **string**  | `["ubuntu-latest"]`        |
|                             | See <https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job>.                                                                                                                                                                                      |              |             |                            |
| **`environment`**           | Destination where to deploy given chart.                                                                                                                                                                                                                                | **true**     | **string**  | -                          |
|                             | Can be an environment name or an environment name with a dynamic identifier.                                                                                                                                                                                            |              |             |                            |
|                             | Example: `review-apps:pr-1234`.                                                                                                                                                                                                                                         |              |             |                            |
| **`tag`**                   | Tag to use for the deployment.                                                                                                                                                                                                                                          | **false**    | **string**  | -                          |
|                             | If not provided, will be set to the current commit SHA.                                                                                                                                                                                                                 |              |             |                            |
| **`url`**                   | The URL which respond to deployed application.                                                                                                                                                                                                                          | **false**    | **string**  | -                          |
|                             | If not provided, will be set to the environment URL.                                                                                                                                                                                                                    |              |             |                            |
|                             | URL can contains placeholders:                                                                                                                                                                                                                                          |              |             |                            |
|                             | - `{{ identifier }}`: will be replaced by the environment identifier.                                                                                                                                                                                                   |              |             |                            |
|                             | Example: `https://{{ identifier }}.my-application.com`.                                                                                                                                                                                                                 |              |             |                            |
| **`deploy-type`**           | Type of deployment to perform.                                                                                                                                                                                                                                          | **false**    | **string**  | `helm-repository-dispatch` |
|                             | Supported values:                                                                                                                                                                                                                                                       |              |             |                            |
|                             | - [`helm-repository-dispatch`](../../actions/deploy/helm-repository-dispatch/README.md).                                                                                                                                                                                |              |             |                            |
| **`deploy-parameters`**     | Inputs to pass to the deployment action.                                                                                                                                                                                                                                | **false**    | **string**  | -                          |
|                             | JSON object, depending on the deploy-type.                                                                                                                                                                                                                              |              |             |                            |
|                             | For example, for `helm-repository-dispatch`:                                                                                                                                                                                                                            |              |             |                            |
|                             | <!-- textlint-disable --><pre lang="json">{&#13; "repository": "my-org/my-repo"&#13;}</pre><!-- textlint-enable -->                                                                                                                                                     |              |             |                            |
| **`oci-registry`**          | OCI registry where to pull and push images and chart.                                                                                                                                                                                                                   | **false**    | **string**  | `ghcr.io`                  |
| **`oci-registry-username`** | Username configuration used to log against OCI registries for the image build.                                                                                                                                                                                          | **false**    | **string**  | -                          |
|                             | Accepts either a single username string (default format) or a JSON object using the same keys as `oci-registry`.                                                                                                                                                        |              |             |                            |
|                             | Defaults to the repository owner when not set.                                                                                                                                                                                                                          |              |             |                            |
|                             | See <https://github.com/docker/login-action#usage>.                                                                                                                                                                                                                     |              |             |                            |
| **`images`**                | Images to build parameters.                                                                                                                                                                                                                                             | **true**     | **string**  | -                          |
|                             | See <https://github.com/hoverkraft-tech/ci-github-container/blob/main/.github/workflows/docker-build-images.md>.                                                                                                                                                        |              |             |                            |
| **`build-parameters`**      | Additional parameters forwarded to the image build workflow.                                                                                                                                                                                                            | **false**    | **string**  | `{}`                       |
|                             | JSON object using the image build workflow input names as keys.                                                                                                                                                                                                         |              |             |                            |
|                             | Supported keys:                                                                                                                                                                                                                                                         |              |             |                            |
|                             | - `lfs`                                                                                                                                                                                                                                                                 |              |             |                            |
|                             | - `build-secret-github-app-token-env`                                                                                                                                                                                                                                   |              |             |                            |
|                             | - `build-secret-github-app-client-id`                                                                                                                                                                                                                                   |              |             |                            |
|                             | - `build-secret-github-app-owner`                                                                                                                                                                                                                                       |              |             |                            |
|                             | - `build-secret-github-app-repositories`                                                                                                                                                                                                                                |              |             |                            |
|                             | - `cache-type`                                                                                                                                                                                                                                                          |              |             |                            |
|                             | - `buildkitd-config-inline`                                                                                                                                                                                                                                             |              |             |                            |
|                             | - `sign`                                                                                                                                                                                                                                                                |              |             |                            |
|                             | - `attest`                                                                                                                                                                                                                                                              |              |             |                            |
|                             | Example:                                                                                                                                                                                                                                                                |              |             |                            |
|                             | <!-- textlint-disable --><pre lang="json">{&#13; "cache-type": "registry",&#13; "sign": false,&#13; "buildkitd-config-inline": "[registry.\"my-registry.local:5000\"]\nhttp = true\ninsecure = true"&#13;}</pre><!-- textlint-enable -->                                |              |             |                            |
| **`chart-name`**            | Chart component in the publication namespace: {owner}/{repository}/charts/{chart-name}.                                                                                                                                                                                 | **false**    | **string**  | `application`              |
|                             | The published root chart keeps the calling repository name.                                                                                                                                                                                                             |              |             |                            |
| **`chart-path`**            | Path to the chart to validate and release.                                                                                                                                                                                                                              | **false**    | **string**  | `charts/application`       |
|                             | See <https://github.com/hoverkraft-tech/ci-github-container/blob/main/.github/workflows/helm-chart-ci.md>.                                                                                                                                                              |              |             |                            |
| **`chart-sign`**            | Sign the published Helm chart.                                                                                                                                                                                                                                          | **false**    | **boolean** | `true`                     |
|                             | See <https://github.com/hoverkraft-tech/ci-github-container/blob/main/actions/helm/release-chart/README.md>.                                                                                                                                                            |              |             |                            |
|                             | Requires `id-token: write` on the chart release job when enabled.                                                                                                                                                                                                       |              |             |                            |
| **`chart-values`**          | Define chart values to be filled before validation and publication.                                                                                                                                                                                                     | **false**    | **string**  | `[]`                       |
|                             | See <https://github.com/hoverkraft-tech/ci-github-container/blob/main/actions/helm/prepare-chart/README.md>.                                                                                                                                                            |              |             |                            |
|                             | Accept placeholders:                                                                                                                                                                                                                                                    |              |             |                            |
|                             | - `{{ tag }}`: will be replaced by the tag.                                                                                                                                                                                                                             |              |             |                            |
|                             | - `{{ url }}`: will be replaced by the URL.                                                                                                                                                                                                                             |              |             |                            |
|                             | If "path" starts with "deploy", the chart value will be passed to the deploy action.                                                                                                                                                                                    |              |             |                            |
|                             | Example:                                                                                                                                                                                                                                                                |              |             |                            |
|                             | <!-- textlint-disable --><pre lang="json">[&#13; { "path": ".image", "image": "application" },&#13; { "path": ".application.version", "value": "{{ tag }}" },&#13; { "path": "deploy.ingress.hosts[0].host", "value": "{{ url }}" }&#13;]</pre><!-- textlint-enable --> |              |             |                            |
| **`github-app-client-id`**  | GitHub App Client ID to generate GitHub token in place of github-token.                                                                                                                                                                                                 | **false**    | **string**  | -                          |
|                             | See <https://github.com/actions/create-github-app-token>.                                                                                                                                                                                                               |              |             |                            |

<!-- inputs:end -->

<!-- secrets:start -->

## Secrets

| **Secret**                        | **Description**                                                                           | **Required** |
| --------------------------------- | ----------------------------------------------------------------------------------------- | ------------ |
| **`oci-registry-pull-password`**  | Read-only registry password for installing the prepared chart with private images.        | **false**    |
|                                   | Defaults to the validation job's read-only GITHUB_TOKEN for GHCR.                         |              |
|                                   | Publication credentials are not forwarded to chart validation.                            |              |
| **`oci-registry-password`**       | OCI registry password.                                                                    | **true**     |
| **`build-secrets`**               | List of secrets to expose to the build.                                                   | **false**    |
|                                   | See <https://docs.docker.com/build/ci/github-actions/secrets/>.                           |              |
| **`build-secret-github-app-key`** | GitHub App private key to generate a token to be passed to the image build as secret env. | **false**    |
|                                   | See <https://github.com/actions/create-github-app-token>.                                 |              |
| **`github-token`**                | GitHub token for deploying.                                                               | **false**    |
|                                   | Permissions:                                                                              |              |
|                                   | - contents: write                                                                         |              |
| **`github-app-key`**              | GitHub App private key to generate GitHub token in place of github-token.                 | **false**    |
|                                   | See <https://github.com/actions/create-github-app-token>.                                 |              |

<!-- secrets:end -->

<!-- outputs:start -->
<!-- outputs:end -->

<!-- examples:start -->

## Examples

### Deploy to environment on demand to ArgoCD using GitHub App token

- Using comment trigger (e.g. `/deploy`) on an issue or pull-request.

- Using `workflow_call` to deploy via other workflows.

```yml
---
name: Deploy

on:
  issue_comment:
    types: [created]
  workflow_call:
    inputs:
      tag:
        required: true
        type: string
      environment:
        required: true
        type: string

permissions:
  contents: write
  issues: write
  packages: write
  pull-requests: write
  deployments: write
  actions: read
  id-token: write

jobs:
  deploy:
    name: Deploy
    uses: hoverkraft-tech/ci-github-publish/.github/workflows/deploy-chart.yml@6e5e8ea10078a0d4361e09c00b1490029b255c20 # 4.0.0
    secrets:
      oci-registry-password: ${{ secrets.GITHUB_TOKEN }}
      github-app-key: ${{ secrets.CI_BOT_APP_PRIVATE_KEY }}
    with:
      url: ${{ (inputs.environment == 'uat' && vars.UAT_URL) || (inputs.environment == 'production' && vars.PRODUCTION_URL) || vars.REVIEW_APPS_URL }}
      tag: ${{ inputs.tag }}
      environment: ${{ inputs.environment }}
      github-app-id: ${{ vars.CI_BOT_APP_ID }}
      deploy-parameters: |
        { "repository": "${{ github.repository_owner }}/argocd-app-of-apps" }
      images: |
        [
           {
            "name": "application",
            "context": ".",
            "dockerfile": "./docker/application/Dockerfile",
            "build-args": { "APP_PATH": "./application/" },
            "target": "prod",
            "platforms": ["linux/amd64"]
          }
        ]
      chart-values: |
        [
          { "path": ".image", "image": "application" },
          { "path": ".application.version", "value": "{{ tag }}" },
          { "path": "deploy.ingress.hosts[0].host", "value": "{{ url }}" }
        ]
```

<!-- examples:end -->

<!-- contributing:start -->

## Contributing

Contributions are welcome! Please see the [contributing guidelines](https://github.com/hoverkraft-tech/ci-github-publish/blob/main/CONTRIBUTING.md) for more details.

<!-- contributing:end -->

<!-- security:start -->
<!-- security:end -->

<!-- license:start -->

## License

This project is licensed under the MIT License.

SPDX-License-Identifier: MIT

Copyright © 2026 hoverkraft-tech

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->

<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!-- jscpd:ignore-end -->

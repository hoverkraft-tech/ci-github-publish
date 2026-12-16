<!-- header:start -->

# ![Icon](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJmZWF0aGVyIGZlYXRoZXItZmlsZS10ZXh0IiBjb2xvcj0iYmx1ZSI+PHBhdGggZD0iTTE0IDJINmEyIDIgMCAwIDAtMiAydjE2YTIgMiAwIDAgMCAyIDJoMTJhMiAyIDAgMCAwIDItMlY4eiI+PC9wYXRoPjxwb2x5bGluZSBwb2ludHM9IjE0IDIgMTQgOCAyMCA4Ij48L3BvbHlsaW5lPjxsaW5lIHgxPSIxNiIgeTE9IjEzIiB4Mj0iOCIgeTI9IjEzIj48L2xpbmU+PGxpbmUgeDE9IjE2IiB5MT0iMTciIHgyPSI4IiB5Mj0iMTciPjwvbGluZT48cG9seWxpbmUgcG9pbnRzPSIxMCA5IDkgOSA4IDkiPjwvcG9seWxpbmU+PC9zdmc+) GitHub Action: Deploy - ArgoCD Manifest Files

<div align="center">
  <img src="../../../.github/logo.svg" width="60px" align="center" alt="Deploy - ArgoCD Manifest Files" />
</div>

---

<!-- header:end -->

<!-- jscpd:ignore-start -->

<!-- badges:start -->

[![Marketplace](https://img.shields.io/badge/Marketplace-deploy------argocd--manifest--files-blue?logo=github-actions)](https://github.com/marketplace/actions/deploy---argocd-manifest-files)
[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-publish)](https://github.com/hoverkraft-tech/ci-github-publish/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-publish)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-publish?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-publish?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-publish/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml)

<!-- badges:end -->

<!-- jscpd:ignore-end -->

<!-- overview:start -->

## Overview

Prepares the ArgoCD manifest files for deployment.
Fills in the required fields and updates the Helm chart values.
This action is used to deploy an application using ArgoCD.
It updates the application manifest with the provided values and deploys it to the specified namespace.

### Updated Helm chart values

1. Common updates:

- All values provided in the `chart-values` input are injected into the Helm chart at their specified YAML paths. Each entry must include a `path` (YAML key) and a `value`.
- The deployment ID is automatically added to the chart values as `.deploymentId`, allowing the chart to reference the current deployment instance.
- The step validates that each chart value entry contains both `path` and `value` properties, ensuring correct input structure.

2. Vendor-specific updates for the chart version and other properties:

- Updates the `tags.datadoghq.com/version` key to the chart version in Helm values.

### Files/paths updated by this action

1. The ArgoCD application manifest file (input `application-file`) is updated with:

- Metadata:
  - Name: set to the target namespace
  - Annotations:
    - "argocd.argoproj.io/application-repository": set to the application repository
    - "argocd.argoproj.io/deployment-id": set to the deployment ID
- Spec:
  - Destination:
    - Namespace: set to the target namespace
  - Source or Sources: supports both singular `source` and multiple `sources` array formats
    - Chart/RepoURL: validated against the provided `chart-name` and `chart-repository` inputs; the action fails if they do not match the manifest contents
    - TargetRevision: set to the Helm chart version
    - Source Selection: when multiple `sources` entries exist, only the entry (or entries) whose chart and repoURL match the provided inputs is updated; the action fails if no entry matches
    - Plugin - hoverkraft-deployment (if exists in source or any sources[]):
      - Environment variable `HOVERKRAFT_DEPLOYMENT_ID`: updated with the deployment ID to trigger sync detection
    - Helm Values:
      - Chart values: custom values provided via the `chart-values` input, allowing dynamic configuration of the Helm chart (e.g., application URIs, feature flags).
      - Deployment ID: injected as a value to identify the deployment instance within the chart values.
      - Vendor-specific values: additional values set for integrations, such as updating `tags.datadoghq.com/version` for Datadog monitoring/versioning.

Example with singular `source` format:

```yaml
metadata:
  name: my-namespace
  annotations:
    argocd.argoproj.io/application-repository: https://github.com/my-org/my-app
    argocd.argoproj.io/deployment-id: deploy-1234
spec:
  destination:
    namespace: my-namespace
  source:
    chart: my-chart
    repoURL: https://charts.example.com
    targetRevision: 1.2.3
    # If using ArgoCD plugin (optional):
    plugin:
      name: hoverkraft-deployment
      env:
        - name: HOVERKRAFT_DEPLOYMENT_ID
          value: deploy-1234
    helm:
      values:
        application:
          appUri: https://my-app-review-app-1234.my-org.com
        deploymentId: deploy-1234
        tags:
          datadoghq.com:
            version: 1.2.3
```

Example with multiple `sources` array format:

```yaml
metadata:
  name: my-namespace
  annotations:
    argocd.argoproj.io/application-repository: https://github.com/my-org/my-app
    argocd.argoproj.io/deployment-id: deploy-1234
spec:
  destination:
    namespace: my-namespace
  sources:
    - chart: my-chart
      repoURL: https://charts.example.com
      targetRevision: 1.2.3
      # If using ArgoCD plugin (optional):
      plugin:
        name: hoverkraft-deployment
        env:
          - name: HOVERKRAFT_DEPLOYMENT_ID
            value: deploy-1234
      helm:
        values:
          application:
            appUri: https://my-app-review-app-1234.my-org.com
          deploymentId: deploy-1234
          tags:
            datadoghq.com:
              version: 1.2.3
```

2. The extra manifest file (input `manifest-file`) is updated with:

- Metadata:
  - Name: set to the target namespace (if the `metadata.name` field exists)
  - Annotations:
    - "app.kubernetes.io/instance": set to the target namespace (if the annotation exists)
  - Namespace: set to the target namespace (if the `metadata.namespace` field exists)

Example:

```yaml
metadata:
  name: my-namespace
  annotations:
    app.kubernetes.io/instance: my-namespace
```

<!-- overview:end -->

<!-- usage:start -->

## Usage

````yaml
- uses: hoverkraft-tech/ci-github-publish/actions/deploy/argocd-manifest-files@9bdc7cb1abaa42bed6ecd66f48a742a22169a06a # 3.1.6
  with:
    # Deployment ID to be used in the ArgoCD application manifest
    # This input is required.
    deployment-id: ""

    # Namespace to deploy the application
    # This input is required.
    namespace: ""

    # Name of the Helm chart
    # This input is required.
    chart-name: ""

    # Repository URL of the Helm chart
    # This input is required.
    chart-repository: ""

    # Version of the Helm chart
    # This input is required.
    chart-version: ""

    # Values to be replaced in the chart.
    # Example:
    # ```json
    # [
    # { "path": "application.appUri", "value": "https://my-app-review-app-1234.my-org.com" }
    # ]
    # ```
    chart-values: ""

    # Repository of the application
    # This input is required.
    application-repository: ""

    # Path to the application manifest file
    # This input is required.
    application-file: ""

    # Path to the extra manifest file
    # This input is required.
    manifest-file: ""

    # Username to record as having initiated the sync operation
    # This input is required.
    initiated-by: ""
````

<!-- usage:end -->

<!-- jscpd:ignore-start -->

<!-- inputs:start -->

## Inputs

| **Input**                    | **Description**                                                                                                                                                             | **Required** | **Default** |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| **`deployment-id`**          | Deployment ID to be used in the ArgoCD application manifest                                                                                                                 | **true**     | -           |
| **`namespace`**              | Namespace to deploy the application                                                                                                                                         | **true**     | -           |
| **`chart-name`**             | Name of the Helm chart                                                                                                                                                      | **true**     | -           |
| **`chart-repository`**       | Repository URL of the Helm chart                                                                                                                                            | **true**     | -           |
| **`chart-version`**          | Version of the Helm chart                                                                                                                                                   | **true**     | -           |
| **`chart-values`**           | Values to be replaced in the chart.                                                                                                                                         | **false**    | -           |
|                              | Example:                                                                                                                                                                    |              |             |
|                              | <!-- textlint-disable --><pre lang="json">[&#13; { "path": "application.appUri", "value": "https://my-app-review-app-1234.my-org.com" }&#13;]</pre><!-- textlint-enable --> |              |             |
| **`application-repository`** | Repository of the application                                                                                                                                               | **true**     | -           |
| **`application-file`**       | Path to the application manifest file                                                                                                                                       | **true**     | -           |
| **`manifest-file`**          | Path to the extra manifest file                                                                                                                                             | **true**     | -           |
| **`initiated-by`**           | Username to record as having initiated the sync operation                                                                                                                   | **true**     | -           |

<!-- inputs:end -->

<!-- outputs:start -->
<!-- outputs:end -->

<!-- secrets:start -->
<!-- secrets:end -->

<!-- examples:start -->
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

Copyright © 2026 Hoverkraft

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->

<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!-- jscpd:ignore-end -->

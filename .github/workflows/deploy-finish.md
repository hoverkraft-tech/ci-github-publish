<!-- header:start -->

# GitHub Reusable Workflow: Deploy - Finish

<div align="center">
  <img src="../logo.svg" width="60px" align="center" alt="Deploy - Finish" />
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

Reusable workflow that performs the end of a deployment.

What this workflow does:

- If the deployment exposes a URL, run [deploy checks](./deploy-checks.md):
- Update the GitHub deployment status (success or failure).
- Publish a human-readable deployment summary using the deploy/report action.
  See [report](../../actions/deploy/report/README.md).
  - Lighthouse report URL if available.
  - Extra information if provided.

### Permissions

- **`actions`**: `read`
- **`contents`**: `read`
- **`deployments`**: `write`
- **`issues`**: `write`
- **`pull-requests`**: `write`

<!-- overview:end -->

<!-- usage:start -->

## Usage

```yaml
name: Deploy - Finish
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  deploy-finish:
    uses: hoverkraft-tech/ci-github-publish/.github/workflows/deploy-finish.yml@382c41eadb7568dc1c34d82a291cac23b4db286b # 3.1.7
    permissions:
      actions: read
      contents: read
      deployments: write
      issues: write
      pull-requests: write
    with:
      # JSON array of runner(s) to use.
      # See https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job.
      #
      # Default: `["ubuntu-latest"]`
      runs-on: '["ubuntu-latest"]'

      # Deployment ID to use for the deployment.
      # See https://docs.github.com/en/rest/deployments/deployments?apiVersion=2022-11-28#list-deployments.
      #
      # This input is required.
      deployment-id: ""

      # Path to the budget file to use for the Lighthouse check.
      # See [`url-lighthouse`](../../actions/check/url-lighthouse/README.md).
      #
      # Default: `./budget.json`
      budget-path: ./budget.json

      # Maximum time to wait for the deployment to reach a terminal state, in seconds.
      # See [`get-finished`](../../actions/deployment/get-finished/README.md).
      #
      # Default: `300`
      deployment-timeout: "300"

      # Timeout in seconds for the URL ping check.
      # See [`url-ping`](../../actions/check/url-ping/README.md).
      #
      # Default: `60`
      ping-timeout: "60"

      # Extra information to send to the deployment summary.
      # Should be a JSON object.
      extra: ""
```

<!-- usage:end -->

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**                | **Description**                                                                                       | **Required** | **Type**   | **Default**         |
| ------------------------ | ----------------------------------------------------------------------------------------------------- | ------------ | ---------- | ------------------- |
| **`runs-on`**            | JSON array of runner(s) to use.                                                                       | **false**    | **string** | `["ubuntu-latest"]` |
|                          | See <https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job>.                    |              |            |                     |
| **`deployment-id`**      | Deployment ID to use for the deployment.                                                              | **true**     | **string** | -                   |
|                          | See <https://docs.github.com/en/rest/deployments/deployments?apiVersion=2022-11-28#list-deployments>. |              |            |                     |
| **`budget-path`**        | Path to the budget file to use for the Lighthouse check.                                              | **false**    | **string** | `./budget.json`     |
|                          | See [`url-lighthouse`](../../actions/check/url-lighthouse/README.md).                                 |              |            |                     |
| **`deployment-timeout`** | Maximum time to wait for the deployment to reach a terminal state, in seconds.                        | **false**    | **string** | `300`               |
|                          | See [`get-finished`](../../actions/deployment/get-finished/README.md).                                |              |            |                     |
| **`ping-timeout`**       | Timeout in seconds for the URL ping check.                                                            | **false**    | **string** | `60`                |
|                          | See [`url-ping`](../../actions/check/url-ping/README.md).                                             |              |            |                     |
| **`extra`**              | Extra information to send to the deployment summary.                                                  | **false**    | **string** | -                   |
|                          | Should be a JSON object.                                                                              |              |            |                     |

<!-- inputs:end -->

<!-- secrets:start -->
<!-- secrets:end -->

<!-- outputs:start -->
<!-- outputs:end -->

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

Copyright © 2026 hoverkraft-tech

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->

<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!-- jscpd:ignore-end -->

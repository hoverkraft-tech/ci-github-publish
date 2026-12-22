<!-- header:start -->

# GitHub Reusable Workflow: Release Actions

<div align="center">
  <img src="../logo.svg" width="60px" align="center" alt="Release Actions" />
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

Update action guides, workflow guides and the repository catalog in one pull request.

In the root `README.md`, put each marker on its own line.
Use `<!-- header:start -->` and `<!-- header:end -->` for the repository title and logo.
Keep an existing `# Project title` inside the markers or leave them empty to use
the repository name. A root action keeps its own guide unless you opt into a catalog.

Use `<!-- overview:start -->` and `<!-- overview:end -->` for the repository
description in GitHub's **About** section. After editing it, run the calling
workflow manually or let the next push to the default branch refresh it.

Use `<!-- badges:start -->` and `<!-- badges:end -->` for repository badges.
Add custom badges in `.github/readme-badges.json` at the repository root.

Use `<!-- workflows:start -->` and `<!-- workflows:end -->` for reusable workflows.
Use `<!-- actions:start -->` and `<!-- actions:end -->` to list public actions.
To keep a guide in the repository and exclude it from the catalog and public
documentation, put `# ci-dokumentor: internal` on the first line of its manifest.

CI Dokumentor refreshes marked sections from the full repository when components
change, including renames and deletions. The surrounding text stays editable.

### Permissions

- **`contents`**: `read`

<!-- overview:end -->

<!-- usage:start -->

## Usage

```yaml
name: Release Actions
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  release-actions:
    uses: hoverkraft-tech/ci-github-publish/.github/workflows/release-actions.yml@6e5e8ea10078a0d4361e09c00b1490029b255c20 # 4.0.0
    permissions:
      contents: read
    secrets:
      # GitHub token for creating and merging pull request (permissions contents: write and pull-requests: write, workflows: write).
      # See https://github.com/hoverkraft-tech/ci-github-common/blob/main/actions/create-and-merge-pull-request/README.md.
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

      # Update all actions and workflows, regardless of changes.
      update-all: false

      # Merge strategy for the documentation pull request: `merge`, `rebase`, or `squash`.
      # Use `squash` for branches requiring signed commits and enable squash merging in the repository settings.
      #
      # Default: `rebase`
      merge-method: rebase

      # Extra files to include in the public documentation artifact, one glob per line.
      # For example, use `docs/usage/**/*.md` to publish user guides.
      documentation-files: ""

      # JSON array of badges to append after the built-in badges.
      # Defaults to `.github/readme-badges.json` in the repository root. Pass `[]` to skip the file.
      # Each badge requires `label` and `url`. Set `linkUrl` to make it clickable.
      extra-badges: ""

      # GitHub App Client ID to generate GitHub token in place of github-token.
      # See https://github.com/actions/create-github-app-token.
      github-app-client-id: ""
```

<!-- usage:end -->

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**                  | **Description**                                                                                          | **Required** | **Type**    | **Default**         |
| -------------------------- | -------------------------------------------------------------------------------------------------------- | ------------ | ----------- | ------------------- |
| **`runs-on`**              | JSON array of runner(s) to use.                                                                          | **false**    | **string**  | `["ubuntu-latest"]` |
|                            | See <https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job>.                       |              |             |                     |
| **`update-all`**           | Update all actions and workflows, regardless of changes.                                                 | **false**    | **boolean** | `false`             |
| **`merge-method`**         | Merge strategy for the documentation pull request: `merge`, `rebase`, or `squash`.                       | **false**    | **string**  | `rebase`            |
|                            | Use `squash` for branches requiring signed commits and enable squash merging in the repository settings. |              |             |                     |
| **`documentation-files`**  | Extra files to include in the public documentation artifact, one glob per line.                          | **false**    | **string**  | -                   |
|                            | For example, use `docs/usage/**/*.md` to publish user guides.                                            |              |             |                     |
| **`extra-badges`**         | JSON array of badges to append after the built-in badges.                                                | **false**    | **string**  | -                   |
|                            | Defaults to `.github/readme-badges.json` in the repository root. Pass `[]` to skip the file.             |              |             |                     |
|                            | Each badge requires `label` and `url`. Set `linkUrl` to make it clickable.                               |              |             |                     |
| **`github-app-client-id`** | GitHub App Client ID to generate GitHub token in place of github-token.                                  | **false**    | **string**  | -                   |
|                            | See <https://github.com/actions/create-github-app-token>.                                                |              |             |                     |

<!-- inputs:end -->

<!-- secrets:start -->

## Secrets

| **Secret**           | **Description**                                                                                                              | **Required** |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------ |
| **`github-token`**   | GitHub token for creating and merging pull request (permissions contents: write and pull-requests: write, workflows: write). | **false**    |
|                      | See <https://github.com/hoverkraft-tech/ci-github-common/blob/main/actions/create-and-merge-pull-request/README.md>.         |              |
| **`github-app-key`** | GitHub App private key to generate GitHub token in place of github-token.                                                    | **false**    |
|                      | See <https://github.com/actions/create-github-app-token>.                                                                    |              |

<!-- secrets:end -->

<!-- outputs:start -->

## Outputs

| **Output**        | **Description**                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **`artifact-id`** | ID of the uploaded artifact containing generated documentation. If no documentation was generated, this will be empty. |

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

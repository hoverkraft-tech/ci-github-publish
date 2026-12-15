<!-- header:start -->

# Continuous Integration - GitHub - Publish

<div align="center">
  <img src=".github/logo.svg" width="60px" align="center" alt="Logo for Continuous Integration - GitHub - Publish" />
</div>

---

<!-- header:end -->

[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml)

<!-- badges:start -->

[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-publish)](https://github.com/hoverkraft-tech/ci-github-publish/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-publish)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-publish?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-publish?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-publish/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)

<!-- badges:end -->

## Overview

This repository provides opinionated GitHub Actions and reusable workflows for
managing software releases and deployments. It covers release planning and
publication, deployment tracking and checks on live applications and static sites.

## Prerequisites

Use GitHub.com and a runner that supports same-repository `$/` references.
Pin external actions and workflows to a reviewed commit SHA.

Self-hosted runners require version 2.336.0 or newer.
Provide the deployment credentials and GitHub permissions required by the
selected action or workflow.

<!-- workflows:start -->

## Reusable workflows

| Workflow                                                                                    | Description                                                                                           |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [Clean Deploy - ArgoCD App Of Apps](.github/workflows/clean-deploy-argocd-app-of-apps.md)   | Reusable workflow that clean a deployment in an ArgoCD App Of Apps Pattern context.                   |
| [Clean deploy](.github/workflows/clean-deploy.md)                                           | Reusable workflow to clean some deployment.                                                           |
| [Deploy ArgoCD App of Apps](.github/workflows/deploy-argocd-app-of-apps.md)                 | This reusable workflow automates the deployment of a Helm chart using the ArgoCD App Of Apps pattern. |
| [Deploy chart](.github/workflows/deploy-chart.md)                                           | Reusable workflow: Deploy Helm chart                                                                  |
| [Deploy - Checks](.github/workflows/deploy-checks.md)                                       | Reusable workflow that performs deployment checks.                                                    |
| [Deploy - Finish](.github/workflows/deploy-finish.md)                                       | Reusable workflow that performs the end of a deployment.                                              |
| [Deploy - Start](.github/workflows/deploy-start.md)                                         | Reusable workflow: prepare and start a deployment.                                                    |
| [Finish deploy - ArgoCD App of Apps](.github/workflows/finish-deploy-argocd-app-of-apps.md) | Reusable workflow to finish a deploy process in an ArgoCD App Of Apps Pattern context.                |
| [Prepare release](.github/workflows/prepare-release.md)                                     | Reusable workflow that performs release preparation tasks:                                            |
| [Release Actions](.github/workflows/release-actions.md)                                     | Update action guides, workflow guides and the repository catalog in one pull request.                 |

<!-- workflows:end -->

<!-- actions:start -->

## Actions

### ArgoCD

| Action                                                                     | Description                                                                                           |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [ArgoCD - Get Manifest Files](actions/argocd/get-manifest-files/README.md) | Determine all the manifest files needed to deploy the application using ArgoCD for the given context. |

### Check

| Action                                                             | Description                                   |
| ------------------------------------------------------------------ | --------------------------------------------- |
| [Check - URL - Lighthouse](actions/check/url-lighthouse/README.md) | Action to run Lighthouse audits on given URL. |
| [Check - URL - Ping](actions/check/url-ping/README.md)             | Action to run ping check on given URL.        |

### Clean deploy

| Action                                                                                         | Description                                                        |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [Clean deploy - Via a repository dispatch](actions/clean-deploy/repository-dispatch/README.md) | Action to clean a deployment via GitHub repository dispatch event. |

### Deploy

| Action                                                                                           | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Deploy - ArgoCD Manifest Files](actions/deploy/argocd-manifest-files/README.md)                 | Prepares the ArgoCD manifest files for deployment.                                                                                               |
| [Deploy - Get Environment](actions/deploy/get-environment/README.md)                             | Action to get the environment to deploy regarding the workflow context.                                                                          |
| [Deploy - GitHub Pages](actions/deploy/github-pages/README.md)                                   | Deploy a static site to GitHub Pages with bounded retries for delayed artifact availability during build downloads and Pages metadata discovery. |
| [Deploy Helm chart via a repository dispatch](actions/deploy/helm-repository-dispatch/README.md) | Action to deploy an Helm chart via GitHub repository dispatch event.                                                                             |
| [Jampack](actions/deploy/jampack/README.md)                                                      | Action to run Jampack post-processing tool on given static assets.                                                                               |
| [Build a Jekyll site](actions/deploy/jekyll/README.md)                                           | Builds a Jekyll site from source files with automatic asset management and link rewriting.                                                       |
| [Deploy - Report](actions/deploy/report/README.md)                                               | Generate a post-deployment report and update GitHub with the deployment result.                                                                  |

### Deployment

| Action                                                                            | Description                                                                                         |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Deployment - Create deployment](actions/deployment/create/README.md)             | Action to create a new deployment                                                                   |
| [Deployment - Delete deployment(s)](actions/deployment/delete/README.md)          | Action to delete some deployment(s) for the current ref.                                            |
| [Deployment - Get finished deployment](actions/deployment/get-finished/README.md) | Waits for a GitHub deployment to reach a terminal state and returns its latest status and metadata. |
| [Deployment - Read deployment](actions/deployment/read/README.md)                 | Action to retrieve some deployment information.                                                     |
| [Deployment - Update deployment](actions/deployment/update/README.md)             | Action to update a deployment.                                                                      |

### Release

| Action                                                                         | Description                                                                                                      |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| [Release - Create](actions/release/create/README.md)                           | Create or refresh a GitHub release from Release Drafter or from explicit release inputs.                         |
| [Release - Delete](actions/release/delete/README.md)                           | Delete an existing GitHub release for a tag, with optional draft-only cleanup behavior.                          |
| [Release - Get Configuration](actions/release/get-configuration/README.md)     | Action to get the release configuration details                                                                  |
| [Release - Plan](actions/release/plan/README.md)                               | Detect release changes and plan a release identity without creating a Git tag or GitHub release.                 |
| [Release - Summarize changelog](actions/release/summarize-changelog/README.md) | Generate a concise end user release summary from an existing changelog with optional code and link verification. |
| [Release - Update](actions/release/update/README.md)                           | Update an existing GitHub release body, upload release assets, and optionally publish the release for a tag.     |
| [Verify release sources](actions/release/verify/README.md)                     | Verify release tags and publication state without changing the repository.                                       |

### Workflow

| Action                                                                               | Description                                                  |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| [Deployment - Get workflow failure](actions/workflow/get-workflow-failure/README.md) | Inspect the current workflow run and return any failed jobs. |

<!-- actions:end -->

The [release guide](docs/usage/release.md) explains how to plan and publish a release.

See the [documentation index](docs/README.md) for additional guides or the
[development guide](docs/development/action-distributions.md) for local checks.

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

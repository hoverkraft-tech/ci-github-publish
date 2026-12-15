# Continuous Integration - GitHub - Publish

<div align="center">
  <img src=".github/logo.svg" width="60" alt="CI GitHub Publish logo" />
</div>

![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-publish/actions/workflows/__main-ci.yml)
[![GitHub tag](https://img.shields.io/github/tag/hoverkraft-tech/ci-github-publish?include_prereleases=&sort=semver&color=blue)](https://github.com/hoverkraft-tech/ci-github-publish/releases/)
[![License](https://img.shields.io/badge/License-MIT-blue)](#license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Overview

[Plan and publish a release](docs/usage/release.md), deploy an application
or static site, and check the deployed URLs. Use the deployment actions
to track progress in GitHub.

## Prerequisites

Use GitHub.com and a runner that supports same-repository `$/` references.
Pin external actions and workflows to a reviewed commit SHA.

Self-hosted runners require version 2.336.0 or newer.
Provide the deployment credentials and GitHub permissions required by the
selected action or workflow.

## Actions

### Argo CD

- [Get manifest files](actions/argocd/get-manifest-files/README.md)

### Checks

- [Audit a URL with Lighthouse](actions/check/url-lighthouse/README.md)
- [Check an HTTP endpoint](actions/check/url-ping/README.md)

### Deployment cleanup

- [Repository dispatch](actions/clean-deploy/repository-dispatch/README.md)

### Deploy

- [Argo CD manifest files](actions/deploy/argocd-manifest-files/README.md)
- [Get environment](actions/deploy/get-environment/README.md)
- [GitHub Pages](actions/deploy/github-pages/README.md)
- [Helm repository dispatch](actions/deploy/helm-repository-dispatch/README.md)
- [Jampack](actions/deploy/jampack/README.md)
- [Jekyll](actions/deploy/jekyll/README.md)
- [Report](actions/deploy/report/README.md)

### GitHub deployments

- [Create](actions/deployment/create/README.md)
- [Delete](actions/deployment/delete/README.md)
- [Get finished](actions/deployment/get-finished/README.md)
- [Read](actions/deployment/read/README.md)
- [Update](actions/deployment/update/README.md)

### Release

- [Verify release sources](actions/release/verify/README.md)
- [Create or refresh release](actions/release/create/README.md)
- [Delete](actions/release/delete/README.md)
- [Plan](actions/release/plan/README.md)
- [Update](actions/release/update/README.md)
- [Summarize changelog](actions/release/summarize-changelog/README.md)
- [Release configuration](actions/release/get-configuration/README.md)
- [Prepare release notes](actions/release/prepare/README.md)

### Workflow

- [Get workflow failure](actions/workflow/get-workflow-failure/README.md)

## Reusable workflows

### Cleanup

- [Clean deploy](.github/workflows/clean-deploy.md)
- [Clean deploy Argo CD app of apps](.github/workflows/clean-deploy-argocd-app-of-apps.md)

### Deployment

- [Deploy Argo CD app of apps](.github/workflows/deploy-argocd-app-of-apps.md)
- [Deploy chart](.github/workflows/deploy-chart.md)
- [Deploy start](.github/workflows/deploy-start.md)
- [Deploy checks](.github/workflows/deploy-checks.md)
- [Deploy finish](.github/workflows/deploy-finish.md)
- [Finish deploy Argo CD app of apps](.github/workflows/finish-deploy-argocd-app-of-apps.md)

### Releases

- [Prepare release](.github/workflows/prepare-release.md)
- [Release actions](.github/workflows/release-actions.md)

See the [documentation index](docs/README.md) for additional guides.

## Contributing

See the [contributing guidelines](CONTRIBUTING.md) and
[development guide](docs/development/action-distributions.md).

## License

[MIT](LICENSE). Copyright [Hoverkraft](https://hoverkraft.cloud).

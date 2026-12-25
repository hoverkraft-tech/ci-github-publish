# Action development

Use a supported Node.js version satisfying the action packages' engine requirements, npm and Docker.

```sh
make setup
make test
make build
make lint
```

`make setup` installs locked action dependencies with lifecycle scripts disabled.
`make test` runs source tests; `make build` runs each available build script.
Commit source, lockfiles and complete generated `dist` directories together.
`make ci` installs dependencies, tests, verifies committed distributions and lints.
It fails on modified, staged, deleted or untracked distribution files and never
applies dependency or lint fixes. Use `make lint-fix` explicitly for formatting.
Use `make deps-audit` to inspect dependency advisories without rewriting lockfiles.

For one action, use native commands from its directory:

```sh
npm ci --ignore-scripts
npm test
npm run build
```

Use `npm run test:watch` to rerun tests as you edit. Run `npm run build` only
for bundled actions. It cleans `dist` before bundling and collects any additional
license notices afterward. Keep each action's lockfile and build logic local.
Dependency-free helpers need no bundler. Use the existing dependency updater or
native npm commands for intentional upgrades; fixture packages remain independent.

## CI responsibilities

Each action retains its dedicated integration workflow. Source tests use the
Node.js test preset, which configures native reports and optional coverage.
Keep coverage patterns relative to the action directory. Include only the
action's source files and exclude `*.test.js`. The preset supplies reporters
and output paths.
`__shared-ci.yml` calls `__checks.yml` and publishes its retained evidence once
through `publish-ci-reports.yml`. A separate completion gate checks producer and
publication outcomes. The checks workflow exposes all job results automatically.

Every package in the native matrix calls the generic Node.js
`continuous-integration.yml`. Set `coverage: true` on entries that test JavaScript
source files. Bundled packages request the ordinary build artifact
with `build: '{"artifact":"dist"}'`. Package scripts define build, lint and tests;
repository security checks run once. Dedicated action integration workflows
exercise the committed bundles through their public action interfaces.

After the package matrix, Common's existing `action-distributions.yml` compares
those build artifacts with committed output, including added and deleted chunks.
It neither rebuilds nor uploads another artifact. Its trusted `workflow_run`
caller can commit the same output for authorized dependency PRs. Test and build
jobs receive no writer credentials. See the
[distribution workflow](https://github.com/hoverkraft-tech/ci-github-common/blob/main/.github/workflows/action-distributions.md)
for setup, path restrictions and recovery.

Jampack's CLI suite retains test results without measuring third-party coverage.
The release-preparation build retains its additional license collection.

## Automated dependency updates

[Dependabot](../../.github/dependabot.yml) updates GitHub Actions and reusable
workflow references, direct npm dependencies, the Dockerfile and dev container
features. [Renovate](../../.github/renovate.json) covers workflow container
images, the dev container base image, `.node-version`, npm overrides and the
`ci-dokumentor-version` CLI input.

The [Renovate workflow](../../.github/workflows/__renovate.yml) runs weekly.
Use **Run workflow** on `main` to check sooner. Review the CI Dokumentor CLI
version alongside the action pin when the two bots propose separate updates.

Normal CI builds each action and uploads its generated output before checking
whether the committed distribution is stale. The
[commit caller](../../.github/workflows/__commit-action-distributions.yml)
listens to normal PR CI, validates artifacts for every affected package and
commits them together. It never executes PR code. A failed stale-output check
can trigger repair; a failed build supplies no artifact and cannot be published.

See the [shared distribution guide](https://github.com/hoverkraft-tech/ci-github-common/blob/main/.github/workflows/action-distributions.md)
for App setup, immutable author identities and recovery. New packages must reach
the default branch before the writer can update them; ordinary distribution CI
validates them in their introducing PR.

### Verify the Jampack selector package

Jampack's selector stack needs the [upstream DOM update](https://github.com/cheeriojs/cheerio-select/pull/1210)
to use the [patched domutils release](https://github.com/fb55/domutils/releases/tag/v4.1.0).
A direct Git dependency omits the compiled files when install scripts are disabled.
The action therefore installs the unmodified upstream npm archive built from
[commit 1e63995](https://github.com/cheeriojs/cheerio-select/commit/1e639953bb5c909173f3ddf22210a0a18e782361).
The lockfile records its integrity and the archive includes the upstream license.

To verify the archive, start at the repository root with Node.js 26 and npm 11.
Run the build in a fresh checkout outside the action package.

```sh
archive="$PWD/actions/deploy/jampack/vendor/cheerio-select-1e63995.tgz"
git clone https://github.com/cheeriojs/cheerio-select.git ../cheerio-select
cd ../cheerio-select
git checkout --detach 1e639953bb5c909173f3ddf22210a0a18e782361
npm ci --ignore-scripts
npm run build
cmp "$archive" "$(npm pack --ignore-scripts --silent)"
```

FIXME - Once [cheerio-select publishes the fix](https://github.com/cheeriojs/cheerio-select/issues/1307),
replace the local archive with the release. Remove the overrides from each action
as its parents adopt compatible versions. Verify with `npm ls domutils`, `npm audit`
and `npm test` in each affected directory.

## CI testing strategy

Keep each action's implementation and tests together. Use a PascalCase file
for each class and keep the entry point focused on inputs, outputs and errors.
Group native Node.js cases with `describe` and `it`. Separate fixture setup,
the operation and checks of its observable result. Use `t.after` for cleanup.

Use `Arrange -`, `Act -` and `Assert -` step names in the dedicated action
workflows. Verify observable outputs and expected failures. Run necessary
`Cleanup -` steps even when assertions fail.

The Jampack test covers CSS, JavaScript and local and remote images. Review
the [scoped Trivy exceptions](../../.github/linters/trivy-ignore.yaml) and
dependency overrides before changing Jampack, its arguments or its input paths.

GIT_COMMON_DIR := $(shell git rev-parse --path-format=absolute --git-common-dir)

SHELL := /bin/bash
.DEFAULT_GOAL := help
.PHONY: help lint lint-fix setup test build check-distributions deps-audit ci

ACTION_PACKAGES := $(sort $(patsubst %/package.json,%,$(shell find actions -name node_modules -prune -o -name dist -prune -o -name package.json -print)))

help: ## Display help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'

lint: ## Execute linting
	$(call run_linter,)

lint-fix: ## Execute linting and fix
	$(call run_linter, \
		-e FIX_YAML_PRETTIER=true \
		-e FIX_MARKDOWN=true \
		-e FIX_MARKDOWN_PRETTIER=true \
		-e FIX_NATURAL_LANGUAGE=true \
		-e FIX_SHELL_SHFMT=true \
		-e FIX_BIOME_LINT=true \
		-e FIX_BIOME_FORMAT=true \
	)

setup: ## Install locked action development dependencies
	$(call run_npm_for_packages,ci --ignore-scripts --no-audit --no-fund)

test: ## Run action source tests
	$(call run_npm_for_packages,test)

build: ## Rebuild action distributions where present
	$(call run_npm_for_packages,run --if-present build)

check-distributions: build ## Verify committed distributions match their source
	@set -eu; changes="$$(git status --porcelain --untracked-files=all -- ':(glob)actions/**/dist/**')"; \
	if [ -n "$$changes" ]; then \
		printf '%s\n' "$$changes"; \
		echo 'Run make build and commit the generated distributions.' >&2; \
		exit 1; \
	fi

deps-audit: ## Check action dependencies without changing lockfiles
	$(call run_npm_for_packages,audit)

ci: ## Install dependencies and run checks without applying fixes
	$(MAKE) setup
	$(MAKE) test
	$(MAKE) check-distributions
	$(MAKE) lint

define run_linter
	DEFAULT_WORKSPACE="$(CURDIR)"; \
	LINTER_IMAGE="ci-github-publish-linter:local"; \
	VOLUME="$$DEFAULT_WORKSPACE:$$DEFAULT_WORKSPACE"; \
	DEFAULT_BRANCH="$$(git -C "$$DEFAULT_WORKSPACE" rev-parse --abbrev-ref HEAD 2>/dev/null)"; \
	docker build --platform=linux/amd64 --build-arg UID=$(shell id -u) --build-arg GID=$(shell id -g) --tag $$LINTER_IMAGE .; \
	docker run \
		-v "$(GIT_COMMON_DIR):$(GIT_COMMON_DIR):ro" \
		--platform=linux/amd64 \
		-v $$VOLUME \
		--rm \
		-e RUN_LOCAL=true \
		-e DEFAULT_WORKSPACE="$$DEFAULT_WORKSPACE" \
		-e DEFAULT_BRANCH="$$DEFAULT_BRANCH" \
		-e IGNORE_GITIGNORED_FILES=true \
		-e USE_FIND_ALGORITHM=false \
		-e FILTER_REGEX_INCLUDE="$(filter-out $@,$(MAKECMDGOALS))" \
		$(1) \
		$$LINTER_IMAGE
endef

#############################
# Argument fix workaround
#############################
ifneq ($(filter lint lint-fix,$(firstword $(MAKECMDGOALS))),)
%:
	@:
endif

define run_npm_for_packages
	@set -eu; \
	for directory in $(ACTION_PACKAGES); do \
		npm --prefix "$$directory" $(1); \
	done
endef

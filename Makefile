.DEFAULT_GOAL := help
SHELL := /bin/bash

# ------------------------------------------------------------------------------
# Variables
# ------------------------------------------------------------------------------
COMPOSE_PROD := docker compose -f docker-compose.yml
COMPOSE_DEV  := docker compose -f docker-compose.dev.yml

# ------------------------------------------------------------------------------
# Target definitions
# ------------------------------------------------------------------------------
.PHONY: help install dev build start lint lint-fix clean clean-all \
        docker-build docker-up docker-down docker-logs docker-restart \
        docker-dev docker-dev-down docker-dev-logs \
        cf-preview cf-deploy cf-pages-deploy

## Show available targets
help:
	@echo "Usage: make [target]"
	@echo ""
	@echo "Development:"
	@echo "  install          Install node dependencies (npm install)"
	@echo "  dev              Start local Next.js development server"
	@echo "  build            Build static SSG production export"
	@echo "  start            Start Next.js production server locally"
	@echo "  lint             Run Oxlint"
	@echo "  lint-fix         Run Oxlint with auto-fix"
	@echo "  clean            Remove build output (.next, out)"
	@echo "  clean-all        Remove build output and node_modules"
	@echo ""
	@echo "Cloudflare Wrangler:"
	@echo "  cf-preview       Test static export locally using Wrangler Workers runtime"
	@echo "  cf-deploy        Build & deploy to Cloudflare Workers Static Assets"
	@echo "  cf-pages-deploy  Build & deploy directly to Cloudflare Pages"
	@echo ""
	@echo "Docker (Production):"
	@echo "  docker-build     Build production Docker image"
	@echo "  docker-up        Start production stack in background"
	@echo "  docker-down      Stop production stack"
	@echo "  docker-restart   Restart production stack"
	@echo "  docker-logs      Tail production container logs"
	@echo ""
	@echo "Docker (Development):"
	@echo "  docker-dev       Start dev container with hot-reloading"
	@echo "  docker-dev-down  Stop dev container"
	@echo "  docker-dev-logs  Tail dev container logs"

# ------------------------------------------------------------------------------
# Node / Next.js
# ------------------------------------------------------------------------------
install:
	npm install

dev:
	npm run dev

build:
	npm run build

start:
	npm run start

lint:
	npm run lint

lint-fix:
	npm run lint:fix

clean:
	rm -rf .next out

clean-all: clean
	rm -rf node_modules

# ------------------------------------------------------------------------------
# Cloudflare Wrangler
# ------------------------------------------------------------------------------
cf-preview: build
	npx wrangler dev

cf-deploy: build
	npx wrangler deploy

cf-pages-deploy: build
	npx wrangler pages deploy out --project-name=fkusk-bedahsaraf

# ------------------------------------------------------------------------------
# Docker Production
# ------------------------------------------------------------------------------
docker-build:
	$(COMPOSE_PROD) build

docker-up:
	$(COMPOSE_PROD) up -d --build

docker-down:
	$(COMPOSE_PROD) down

docker-restart:
	$(COMPOSE_PROD) restart

docker-logs:
	$(COMPOSE_PROD) logs -f

# ------------------------------------------------------------------------------
# Docker Development
# ------------------------------------------------------------------------------
docker-dev:
	$(COMPOSE_DEV) up --build

docker-dev-down:
	$(COMPOSE_DEV) down

docker-dev-logs:
	$(COMPOSE_DEV) logs -f

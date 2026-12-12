# PaperTrader API

> Backend API for a simulated stock & algorithmic trading platform — built with TypeScript, NestJS, Drizzle ORM, PostgreSQL, Socket.io & Docker *(HOGENT Applied Computer Science project, graded 18/20)*.

PaperTrader lets users practice trading with virtual capital alongside automated trading bots, live market data synchronization, and real-time WebSocket price streams.

## Core Features

- **Portfolios, Watchlists & Bots** — Multi-portfolio management, many-to-many watchlists, and configurable automated trading strategies with full order history.
- **Auth & Roles** — JWT authentication with role-based access control (`user` / `admin`) and avatar uploads.
- **Live Market Data & WebSockets** — Periodic price sync via the [Finnhub API](https://finnhub.io) and real-time price broadcasts (`stockPriceUpdate`) over Socket.io.
- **Interactive Docs & E2E Tests** — OpenAPI/Swagger UI at `/docs` and isolated container-based end-to-end tests.

## Data Model (ERD)

![ERD](https://kroki.io/erd/svg/eNptUcFOwzAMvfsrKnEb2mG_wBcgYOIwochLPGotS4rjbvTvSTLaddBDEif2e88v3m0TyQes-nwYdkAnZA8dpnSJ4kyLqYUDS1IT8ETgcYysECo5gwoSPSXAMyrKVjzA7ilq5txHLZSPI3fFJZWM-xyMDh0BJ4NW-UwZ9BxFD9FzzNBujCvBIpHtRSio2aPHYAvBO6ptPaeifRnj_0BHyQp3yjHMXcDuVaM9ZmwqZylXtkeSe7lOOItxcH12MsxVR_id9I0MnRuF3gRDKr5jyPV6u9Vm773fmin_9dVjUNYBahuZzdA32b56uUa_Gg_NC3lUzoMpE2426_WqyWOBvMpl00zfPStYepv8wRT9SVTjUPfFzMR6zc7cz0Gz5x-QEOnI)

## Quickstart

**Prerequisites:** Node.js ≥ 20, `pnpm`, and Docker.

```bash
# 1. Install dependencies & configure environment
pnpm install
cp .env.example .env

# 2. Start API + PostgreSQL in Docker
pnpm docker:up

# 3. (Optional) Seed demo users, stocks & portfolios in a second terminal
pnpm seed

```

* **API:** `http://localhost:3000/api`
* **Swagger Docs:** `http://localhost:3000/docs`
* **Live Ticker Demo:** `http://localhost:3000/scripts/test-sockets.html`

> **Local seed accounts:** `test@admin.com` / `password1234` and `test@user.com` / `password123`

## Running E2E Tests

```bash
cp .env.test.example .env.test
pnpm test:e2e:cov

```

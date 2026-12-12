# PaperTrader API

> Backend API for a simulated stock & algorithmic trading platform. Build with TypeScript, NestJS, Drizzle ORM, PostgreSQL, Socket.io & Docker *(HOGENT Applied Computer Science project, graded 18/20)*.

## Overview & Purpose

Retail investors often test trading ideas with real capital before validating their strategies or rely on static delayed charts that fail to reflect live market dynamics. **PaperTrader** solves this by providing a risk-free simulation engine where users can manage virtual portfolios, track watchlists and deploy automated trading bots against real-time market price streams.

From an engineering perspective, the project was designed to build a production-grade modular backend: decoupling real-time WebSocket broadcasting from background market-data ingestion. Enforcing strict relational integrity and verifying every user and bot workflow through isolated end-to-end tests.

## Core Features

- **Portfolios, Watchlists & Trading Bots:** Multi-portfolio virtual capital management and configurable automated bots (RSI and trend-following strategies) with complete buy/sell transaction logs.
- **Authentication & Access Control:** Stateless JWT authentication, role-based guards (`user` / `admin`), request validation and validated avatar file uploads.
- **Live Market Data & WebSocket Streams:** Periodic stock price synchronization via the [Finnhub API](https://finnhub.io) combined with real-time price updates (`stockPriceUpdate`) pushed over Socket.io.
- **Interactive API Docs & E2E Testing:** Full OpenAPI/Swagger documentation at `/docs`, a built-in demo dashboard for testing live WebSocket streams and automated E2E test suites running against an isolated PostgreSQL container.

## Architecture & Data Model


```

Finnhub API ──▶ StockService (Async Sync & Simulation) ──▶ PostgreSQL (Drizzle ORM)
│
▼
StockGateway (Socket.io) ──▶ Live Client Stream

```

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

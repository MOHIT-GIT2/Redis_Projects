# Redis Projects

A hands-on collection of backend projects built to explore **Redis and its practical use cases** with Node.js. Each mini-project focuses on a specific Redis feature or backend pattern, from temporary data and caching to queues, background jobs, Pub/Sub, and sorted-set leaderboards.

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – REST API development
- **Redis** – In-memory data store and messaging
- **ioredis** – Redis client for Node.js
- **BullMQ** – Background job and queue processing
- **Docker Compose** – Local service setup
- **MongoDB** – Used in selected examples

## Projects

| Project | What it explores | Main concepts |
|---|---|---|
| [Setup Local Redis](./steup-local-redis) | Connecting a Node.js application to a locally running Redis instance | Redis connection, Docker |
| [Login OTP with TTL](./login-OTP-TTL) | Storing and validating temporary OTPs | Key-value storage, expiration, TTL |
| [User Profile: JSON vs Hash](./user-profile-json-vs-hash) | Comparing ways to represent user profile data in Redis | Redis strings, hashes, JSON |
| [Email Queue with Redis Lists](./email-queue-redisList) | Creating a simple queue to process email tasks | Redis Lists, producer-consumer pattern |
| [Order Creation with BullMQ](./order-creation-job-bullMQ) | Moving order processing into background jobs | Queues, workers, asynchronous processing |
| [Admin Notifications with Pub/Sub](./admin-notification-pub-sub) | Sending messages from a publisher to subscribers | Redis Pub/Sub, channels |
| [Site Banner](./site-banner) | Managing a site-wide banner using Redis-backed data | Redis data storage, application integration |
| [Live Leaderboard](./live-leaderboard-redis) | Building a leaderboard with score updates and rank lookups | Sorted Sets, `ZINCRBY`, `ZREVRANGE`, `ZREVRANK` |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Redis](https://redis.io/) (or Docker)
- npm

### Clone the repository

```bash
git clone https://github.com/MOHIT-GIT2/Redis_Projects.git
cd Redis_Projects
```

### Start Redis

If you use the repository's Docker Compose configuration:

```bash
docker compose up -d
```

### Run a project

Each mini-project is self-contained and has its own `package.json`.

For example, to run the OTP project:

```bash
cd login-OTP-TTL
npm install
```

Then use the scripts defined in that project's `package.json` to start it. Repeat the process from the relevant project directory for the other examples.

> **Note:** Some projects may require additional services or environment variables. Check the individual project files before running them.

## Redis Concepts Covered

- **Key-value storage** – Store and retrieve application data.
- **Expiration and TTL** – Automatically expire temporary data such as OTPs.
- **Hashes and JSON** – Model structured data in Redis.
- **Lists and queues** – Implement basic task queues.
- **BullMQ workers** – Process jobs asynchronously outside the request-response cycle.
- **Pub/Sub** – Broadcast messages between publishers and subscribers.
- **Sorted Sets** – Maintain scores and retrieve leaderboard rankings efficiently.
- **Atomic operations** – Update counters and scores without application-level read-modify-write logic.

## Purpose

This repository is part of my practical learning journey with Redis and backend engineering. The projects are intentionally small and focused, making it easier to understand individual Redis features and how they fit into real-world Node.js applications.

---

**Author:** [Mohit Singal](https://github.com/MOHIT-GIT2)

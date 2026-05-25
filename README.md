# 🦊 Nano Gateway

[![Bun](https://img.shields.io/badge/Bun-%23000000.svg?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh)
[![ElysiaJS](https://img.shields.io/badge/ElysiaJS-%23000000.svg?style=for-the-badge&logo=elysia&logoColor=white)](https://elysiajs.com)
[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

**Nano Gateway** is a high-performance, lightweight edge API gateway built with [Bun](https://bun.sh) and [ElysiaJS](https://elysiajs.com). Designed for extreme low latency and simplicity, it serves as a robust entry point for microservices.

## 🚀 Features

- **Blazing Fast**: Powered by Bun's high-performance runtime and ElysiaJS.
- **Dynamic Proxying**: Transparently forward requests to upstream services with streaming support.
- **Rate Limiting**: Built-in IP-based rate limiting to protect your services.
- **Management Auth**: Secure internal routes with token-based authentication.
- **OpenAPI / Swagger**: Automatic documentation generation.
- **Docker Ready**: Multi-stage Dockerfile optimized for production.
- **Type-Safe**: Full TypeScript support with Zod validation.

## 🛠️ Tech Stack

- **Runtime**: Bun
- **Framework**: ElysiaJS
- **Validation**: Zod
- **Linting/Formatting**: Biome
- **Containerization**: Docker

## 🚦 Getting Started

### Prerequisites

- [Bun](https://bun.sh/docs/installation) installed locally OR [Docker](https://www.docker.com/)

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/guilhermecbatista/nano-gateway.git
   cd nano-gateway
   ```

2. **Install dependencies**:
   ```bash
   bun install
   ```

3. **Setup environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Run in development mode**:
   ```bash
   bun dev
   ```

### Docker Deployment

1. **Build the image**:
   ```bash
   docker build -t nano-gateway .
   ```

2. **Run the container**:
   ```bash
   docker run -p 3333:3333 --env-file .env nano-gateway
   ```

## ⚙️ Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Port the gateway will listen on | `3333` |
| `ALLOWED_ORIGINS` | CORS allowed origins (comma separated) | `*` |
| `GATEWAY_TOKEN` | Secret token for management routes | `Required` |
| `UPSTREAM_URL` | Base URL for the upstream service | `Required` |
| `NODE_ENV` | Environment (development/production) | `development` |

## 📖 API Documentation

You can view the interactive API documentation in the following ways:

- **Online (Scalar)**: [View Documentation](https://registry.scalar.com/@guilhermecbatista/apis/nano-gateway@1.0.0)
- **Local (OpenAPI)**: Once the server is running, access it at `http://localhost:3333/openapi`

## 🛡️ Internal Routes

Internal routes are protected by the `GATEWAY_TOKEN`. You must provide it in the `Authorization` header:

```http
Authorization: Bearer <your-gateway-token>
```

- `GET /metrics`: Gateway performance metrics.
- `POST /flush-cache`: Clear internal caches.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ by [Guilherme Batista](mailto:guilhermebatista.dev@gmail.com)

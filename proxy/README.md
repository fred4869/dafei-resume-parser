# LangCore Local Proxy

This is a minimal local backend proxy for the resume parsing page.

## What It Does

- Keeps the LangCore API key on the server instead of in browser code
- Proxies file upload requests
- Proxies document parsing requests
- Proxies task status polling

## Endpoints

- `GET /api/health`
- `POST /api/langcore/upload`
- `POST /api/langcore/parse`
- `GET /api/langcore/parse-status/:taskId`

## Setup

1. Copy `.env.example` to `.env`
2. Fill in:
   - `LANGCORE_API_KEY`
   - `LANGCORE_UPLOAD_BASE_URL`
   - `LANGCORE_PARSE_BASE_URL`
3. Install dependencies:

```bash
npm install
```

4. Start the local proxy:

```bash
npm run dev
```

## Important

- Rotate the API key that was shared in chat before using it.
- The Apifox document parsing endpoints currently show an internal address like `http://10.0.4.10:18000`.
- If that address is not reachable from your machine, you still need a reachable parsing service domain or an internal network/VPN path.

<pre align="center">
   ______            __            __  __  ____ 
  / ____/___  ____  / /____  _  __/ /_/ / / __ \
 / /   / __ \/ __ \/ __/ _ \| |/_/ __/ __ \/ / / /
/ /___/ /_/ / / / / /_/  __/>  </ /_/ / / / /_/ /
\____/\____/_/ /_/\__/\___/_/|_|\__/_/ /_/\___\_\
</pre>

<h1 align="center">ContextHQ — Wallet Context Engine</h1>

Context as a Service for AI Agents & Humans. Transforms raw multichain data into structured behavior profiles.

## Stack
- **Frontend / Core API**: Next.js 15, Tailwind CSS v4, Framer Motion, TypeScript
- **On-chain Data**: Covalent GoldRush Client SDK (Active Chains, Balances, Transactions, Summaries)
- **AI Engine**: Google Gemini Pro (Wallet DNA & Behavioral Summaries)

## Structure
- `/src/app` — Web App & API endpoints
- `/src/app/api/v1/context` — Public HTTP REST Endpoint
- `/contexthq-sdk` — Typed Client SDK
- `/contexthq-mcp` — Model Context Protocol Stdio Server

---

## Setup

1. **Environment Variables (`.env.local`)**:
```env
GOLDRUSH_API_KEY=your_covalent_key
GEMINI_API_KEY=your_gemini_key
CONTEXT_API_KEYS=ctx_dev_test_key
```

2. **Run Web App**:
```bash
npm install
npm run dev
```

---

## Integration

### REST API
`GET /api/v1/context?address=0x...`
- Header: `X-API-Key: <key>`
- Response: `WalletContext` JSON

### TypeScript SDK
```typescript
import { ContextHQ } from '@contexthq/sdk';
const ctx = new ContextHQ({ apiKey: 'ctx_dev_test_key', baseUrl: 'http://localhost:3000' });
const context = await ctx.getContext('vitalik.eth');
```

### Model Context Protocol (MCP)
Add to Claude/Cursor config:
```json
{
  "mcpServers": {
    "contexthq": {
      "command": "npx",
      "args": ["-y", "@contexthq/mcp-server"],
      "env": {
        "CONTEXTHQ_API_URL": "http://localhost:3000",
        "CONTEXTHQ_API_KEY": "ctx_dev_test_key"
      }
    }
  }
}
```
Exposes tools: `get_wallet_context`, `get_chain_activity`, `get_risk_profile`.

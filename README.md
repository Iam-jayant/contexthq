<pre align="center">
 ██████   ██████  ███    ██ ████████ ███████  ██    ██ ████████ ██   ██  ██████  
██       ██    ██ ████   ██    ██    ██        ██  ██     ██    ██   ██ ██    ██ 
██       ██    ██ ██ ██  ██    ██    █████      ████      ██    ███████ ██    ██ 
██       ██    ██ ██  ██ ██    ██    ██        ██  ██     ██    ██   ██ ██ ▄▄ ██ 
 ██████   ██████  ██   ████    ██    ███████  ██    ██    ██    ██   ██  ██████  
                                                                            ▀▀ 
</pre>

<h1 align="center">ContextHQ</h1>
<p align="center"><strong>AI-Ready Context Layer for On-Chain Data</strong></p>

---

## Overview
ContextHQ is a **Context as a Service** engine for on-chain wallets. It queries verified cross-chain data via the **Covalent GoldRush SDK**, refines it into structured behavior metrics, and uses **Google Gemini AI** to output human-readable profiles and agent-consumable JSON objects.

---

## Key Features
- **Cross-Chain Scanning**: Maps wallet balance and transaction activity across 7 major EVM chains (Ethereum, Polygon, Arbitrum, Optimism, Base, BNB Chain, Avalanche).
- **AI-Powered Identity & DNA**: Classifies wallet types (e.g., DeFi Power User, Yield Farmer) and extracts specific behavior tags (e.g., Gas Optimizer, Multi-chain Native).
- **Affinity & Risk Profiles**: Calculates protocol interactions and runs automated checks for concentration risk, inactivity, and asset distribution.
- **Multichannel Outputs**: Exposes context objects via a Next.js web application, a public REST API, a TypeScript SDK, and an MCP server.

---

## Tech Stack
- **Frontend / UI**: Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, TypeScript
- **On-chain Data**: `@covalenthq/client-sdk` (Balances, Transactions, Activity)
- **AI Summarization**: `@google/generative-ai` (Gemini 1.5 Flash)
- **Agent Integrations**: Model Context Protocol (MCP) SDK

---

## Directory Structure
```
contexthq/
├── src/
│   ├── app/
│   │   ├── page.tsx               # Landing page with animated ASCII chain matrix
│   │   ├── docs/                  # In-app integration guides
│   │   ├── analyze/[address]/     # Dynamic analysis dashboard routes
│   │   └── api/
│   │       ├── analyze/           # Internal analysis pipeline endpoint
│   │       └── v1/context/        # Public API route (Auth: X-API-Key)
│   ├── components/                # Layout, Landing, & Dashboard widgets
│   ├── lib/
│   │   ├── goldrush.ts            # Lazy GoldRushClient client instantiation
│   │   ├── gemini.ts              # Prompt template & model configuration
│   │   └── analyzer.ts            # Mathematical scoring & processing logic
│   └── hooks/                     # useAnalysis client state hook
├── contexthq-sdk/                 # Standalone TypeScript SDK package
└── contexthq-mcp/                 # Standalone Model Context Protocol stdio server
```

---

## Getting Started

### 1. Configure Environment (`.env.local`)
Create `.env.local` in the project root:
```env
GOLDRUSH_API_KEY=your_covalent_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
CONTEXT_API_KEYS=ctx_dev_test_key
```

### 2. Install & Start Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the ContextHQ portal.

---

## Developer Integrations

### 1. REST API
Fetch raw wallet context programmatically:
```bash
curl -X GET "https://your-domain.com/api/v1/context?address=vitalik.eth" \
  -H "X-API-Key: ctx_dev_test_key"
```

### 2. TypeScript SDK
```bash
npm install @contexthq/sdk
```
```typescript
import { ContextHQ } from '@contexthq/sdk';

const ctx = new ContextHQ({ apiKey: 'ctx_dev_test_key', baseUrl: 'http://localhost:3000' });
const context = await ctx.getContext('vitalik.eth');
console.log(context.summary.identity); // DeFi Power User
```

### 3. Model Context Protocol (MCP)
Mount as an MCP server in Cursor, Claude Desktop, or Windsurf:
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

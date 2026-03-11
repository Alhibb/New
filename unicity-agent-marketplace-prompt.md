# 🧠 AI Builder Prompt: Unicity Agent Marketplace Builder

> **Purpose:** Complete specification prompt for an AI coding agent (Cursor, Claude Code, Copilot Workspace, v0, etc.) to build the Unicity Agent Marketplace — a GUI platform where developers deploy paid agent tools on top of Unicity AgentSphere.

---

## 🎯 PROJECT OVERVIEW

Build a **full-stack Agent Marketplace** that sits on top of the existing Unicity AgentSphere ecosystem. The marketplace allows:

- **Developers** to list, deploy, and monetize their AI agents
- **Users** to discover, preview, purchase, and launch agents — all from within a single interface
- **Payments** to flow natively using Unicity's L3 off-chain token system (no gas fees, private, instant)
- **Agents** to be loaded inside AgentSphere as iframes via the existing Connect Protocol

This is a **standalone web app** (React + TypeScript) that integrates with:
1. Unicity AgentSphere wallet and Connect Protocol
2. Unicity State Transition SDK (payments)
3. Nostr protocol (decentralized agent metadata storage and discovery)
4. Unicity's Nostr relay (`wss://sphere-relay.unicity.network`)

---

## 📚 CRITICAL REFERENCE LINKS — READ THESE BEFORE WRITING ANY CODE

### Core Platform
- **AgentSphere Live App:** https://sphere.unicity.network
- **AgentSphere Developer Page:** https://sphere.unicity.network/developers
- **AgentSphere GitHub (main app):** https://github.com/unicity-sphere/sphere
- **Unicity Labs GitHub Org:** https://github.com/unicitynetwork

### SDKs & Packages
- **State Transition SDK (npm):** https://www.npmjs.com/package/@unicitylabs/state-transition-sdk
- **State Transition SDK (GitHub):** https://github.com/unicitynetwork/state-transition-sdk
- **Java State Transition SDK:** https://github.com/unicitynetwork/java-state-transition-sdk
- **Rust State Transition SDK (experimental):** https://github.com/unicitynetwork/rust-state-transition-sdk
- **Nostr JS SDK:** https://github.com/unicitynetwork/nostr-js-sdk
- **Nostr Java SDK:** https://github.com/unicitynetwork/nostr-sdk

### Infrastructure
- **Aggregator / API layer:** https://github.com/unicitynetwork/aggregators_net
- **Aggregator Go:** https://github.com/unicitynetwork/aggregator-go
- **Unicity Orchestrator (MCP agent runtime):** https://github.com/unicitynetwork/unicity-orchestrator
- **Nostr Relay:** https://github.com/unicitynetwork/unicity-relay
- **BFT Consensus Core:** https://github.com/unicitynetwork/bft-core
- **OpenClaw Plugin (agent wallet + Nostr identity):** https://github.com/unicitynetwork/openclaw-unicity
- **Agentic Chatbot (reference implementation):** https://github.com/unicitynetwork/agentic-chatbot
- **Web Wallet (reference):** https://unicitynetwork.github.io/webwallet/
- **Block Explorer:** https://unicity.network/

### Documentation & Papers
- **Unicity Whitepaper:** https://github.com/unicitynetwork/whitepaper/releases/download/latest/Unicity.pdf
- **ZK Bluepaper (Aggregation Layer):** https://github.com/unicitynetwork/aggr-layer-paper/releases/download/latest/aggregation-layer.pdf
- **Formal Execution Model Paper:** https://github.com/unicitynetwork/execution-model-tex/releases/download/latest/unicity-execution-layer.pdf
- **Unicity FAQ:** https://docs.google.com/document/d/1cQ2Zom5zfk5HXj0fRlysYDarj245fIqO4sPfDYPCcTc/
- **Glossary:** https://docs.google.com/document/d/1-6kmf5SqxGuQJGbtJ7wzUnBM7p8N8WsFgtFNH2x384A/

### Test Gateway
- **Testnet API endpoint:** `https://gateway-test.unicity.network`
- **Testnet API (with port):** `https://gateway-test.unicity.network:443`
- **Nostr Relay WSS:** `wss://sphere-relay.unicity.network`

---

## 🏗️ ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│              UNICITY AGENT MARKETPLACE                  │
│                  (This app — React/TS)                  │
├──────────────┬──────────────────┬───────────────────────┤
│  Discovery   │  Agent Detail    │  Developer Dashboard  │
│  & Browse    │  & Preview       │  & Listings Mgmt      │
├──────────────┴──────────────────┴───────────────────────┤
│              Sphere Connect Protocol                    │
│         (PostMessage ↔ AgentSphere Wallet)              │
├──────────────────────────────────────────────────────────┤
│  @unicitylabs/state-transition-sdk  │  nostr-js-sdk     │
│  (Token payments, L3 transfers)     │  (Agent metadata) │
├──────────────────────────────────────────────────────────┤
│  gateway-test.unicity.network  │  sphere-relay (Nostr)  │
│  (Aggregator / proof layer)    │  (Decentralized store) │
└──────────────────────────────────────────────────────────┘
```

---

## 🛠️ TECH STACK

```json
{
  "framework": "React 19 + TypeScript",
  "build": "Vite 7",
  "styling": "Tailwind CSS 4",
  "state": "TanStack Query v5 + Zustand",
  "routing": "React Router DOM v7",
  "animation": "Framer Motion",
  "payments": "@unicitylabs/state-transition-sdk",
  "messaging": "nostr-js-sdk (unicitynetwork)",
  "wallet": "Sphere Connect Protocol (PostMessage API)",
  "storage": "Nostr events on wss://sphere-relay.unicity.network",
  "testing": "Vitest + jsdom"
}
```

Install core dependencies:
```bash
npm install @unicitylabs/state-transition-sdk
npm install react react-dom react-router-dom
npm install @tanstack/react-query zustand
npm install framer-motion tailwindcss
npm install nostr-tools  # for Nostr event signing/verification
```

---

## 📁 PROJECT STRUCTURE

```
src/
├── main.tsx
├── App.tsx                          # Route definitions
├── pages/
│   ├── MarketplacePage.tsx          # Browse & discover agents
│   ├── AgentDetailPage.tsx          # Agent info, pricing, launch
│   ├── DeveloperDashboardPage.tsx   # Publish and manage agents
│   ├── MyAgentsPage.tsx             # User's purchased agents
│   └── SubmitAgentPage.tsx          # Submit new agent form
├── components/
│   ├── marketplace/
│   │   ├── AgentCard.tsx            # Card in the listing grid
│   │   ├── AgentGrid.tsx            # Masonry/grid layout
│   │   ├── CategoryFilter.tsx       # Tag/category filter sidebar
│   │   ├── SearchBar.tsx            # Fuzzy search
│   │   └── FeaturedBanner.tsx       # Hero featured agent
│   ├── agent/
│   │   ├── AgentPreviewFrame.tsx    # Sandboxed iframe preview
│   │   ├── AgentPricingCard.tsx     # Pricing tiers (free/pay-per-use/subscription)
│   │   ├── AgentReviews.tsx         # Community ratings
│   │   └── AgentBadges.tsx          # Verified, Featured, New badges
│   ├── wallet/
│   │   ├── ConnectWalletButton.tsx  # Triggers Sphere Connect
│   │   ├── WalletBalance.tsx        # Shows L3 token balance
│   │   └── PaymentModal.tsx         # Payment confirmation flow
│   ├── developer/
│   │   ├── ListingForm.tsx          # Agent submission form
│   │   ├── RevenueChart.tsx         # Earnings dashboard
│   │   └── AnalyticsPanel.tsx       # Usage stats
│   └── ui/
│       ├── Modal.tsx
│       ├── Badge.tsx
│       ├── Spinner.tsx
│       └── Toast.tsx
├── hooks/
│   ├── useWallet.ts                 # Sphere Connect Protocol hook
│   ├── useAgentPayment.ts           # Payment via State Transition SDK
│   ├── useNostrAgents.ts            # Fetch agents from Nostr relay
│   ├── usePublishAgent.ts           # Publish agent metadata to Nostr
│   └── usePurchasedAgents.ts        # User's purchased agent list
├── sdk/
│   ├── sphereConnect.ts             # PostMessage wallet bridge
│   ├── unicityPayment.ts            # State Transition SDK wrapper
│   └── nostrMarketplace.ts          # Nostr event schema + CRUD
├── types/
│   ├── Agent.ts                     # AgentListing type definition
│   ├── Payment.ts                   # Payment record type
│   └── Developer.ts                 # Developer profile type
├── config/
│   ├── constants.ts                 # Gateway URLs, relay URLs
│   └── categories.ts               # Agent category definitions
└── utils/
    ├── formatTokens.ts
    └── nostrHelpers.ts
```

---

## 📐 DATA MODEL

### AgentListing (stored as Nostr event, kind: 31990)

```typescript
// src/types/Agent.ts

export interface AgentListing {
  id: string;                        // Nostr event ID
  pubkey: string;                    // Developer's Nostr public key
  name: string;                      // Display name
  description: string;               // Full markdown description
  shortDescription: string;          // 140-char summary
  url: string;                       // The iframe URL of the agent
  iconUrl: string;                   // IPFS or https icon
  screenshotUrls: string[];          // Preview screenshots
  category: AgentCategory;
  tags: string[];
  pricing: AgentPricing;
  developer: DeveloperProfile;
  stats: AgentStats;
  verified: boolean;                 // Verified by Unicity Labs
  featured: boolean;
  createdAt: number;                 // Unix timestamp
  updatedAt: number;
}

export type AgentCategory =
  | 'trading'
  | 'gaming'
  | 'productivity'
  | 'defi'
  | 'data'
  | 'social'
  | 'developer-tools'
  | 'other';

export interface AgentPricing {
  model: 'free' | 'one-time' | 'subscription' | 'pay-per-use';
  amount?: number;                   // In Unicity L3 tokens
  subscriptionPeriod?: 'daily' | 'weekly' | 'monthly';
  freeTrialDays?: number;
}

export interface DeveloperProfile {
  pubkey: string;                    // Nostr pubkey = developer identity
  nametag?: string;                  // @username in Unicity nametag system
  displayName: string;
  avatarUrl?: string;
  website?: string;
  agentCount: number;
  totalSales: number;
}

export interface AgentStats {
  installs: number;
  rating: number;                    // 0–5
  reviewCount: number;
}
```

### Nostr Event Schema (Kind 31990 — Agent Listing)

```typescript
// Nostr replaceable event for agent listings
const agentEvent = {
  kind: 31990,
  pubkey: developerPubkey,
  created_at: Math.floor(Date.now() / 1000),
  tags: [
    ['d', agentId],                  // Unique agent identifier
    ['name', agent.name],
    ['url', agent.url],
    ['icon', agent.iconUrl],
    ['category', agent.category],
    ['pricing-model', agent.pricing.model],
    ['pricing-amount', agent.pricing.amount?.toString() ?? '0'],
    ['t', ...agent.tags],            // Hashtag tags for discovery
  ],
  content: JSON.stringify({
    description: agent.description,
    screenshots: agent.screenshotUrls,
    developer: agent.developer,
  }),
};
```

### Purchase Record (stored locally + Nostr DM confirmation)

```typescript
export interface PurchaseRecord {
  agentId: string;
  buyerPubkey: string;
  sellerPubkey: string;
  amount: number;                    // Tokens paid
  txInclusionProof: string;          // From State Transition SDK
  purchasedAt: number;
  expiresAt?: number;                // For subscriptions
  accessToken: string;               // JWT or signed nonce for agent auth
}
```

---

## 🔌 KEY INTEGRATION: Sphere Connect Protocol

This is the most critical integration. The marketplace must communicate with AgentSphere's wallet via the existing PostMessage-based Connect Protocol.

```typescript
// src/sdk/sphereConnect.ts

export type SpherePermission = 'balance' | 'send' | 'sign' | 'identity';

export interface SphereConnectRequest {
  type: 'sphere-connect-request';
  scopes: SpherePermission[];
  appName: string;
  appIconUrl: string;
}

export interface SphereConnectResponse {
  type: 'sphere-connect-response';
  approved: boolean;
  publicKey?: string;
  nametag?: string;
  balance?: number;
}

export class SphereConnectClient {
  private sphereOrigin = 'https://sphere.unicity.network';
  private sphereWindow: Window | null = null;

  // Open Sphere in popup and request connection
  async connect(scopes: SpherePermission[]): Promise<SphereConnectResponse> {
    return new Promise((resolve, reject) => {
      this.sphereWindow = window.open(
        `${this.sphereOrigin}/connect?origin=${window.location.origin}`,
        'sphere-wallet',
        'width=420,height=720,popup=true'
      );

      const handler = (event: MessageEvent) => {
        if (event.origin !== this.sphereOrigin) return;
        if (event.data?.type === 'sphere-connect-response') {
          window.removeEventListener('message', handler);
          resolve(event.data as SphereConnectResponse);
        }
      };

      window.addEventListener('message', handler);

      // Send connect request once Sphere signals ready
      const readyHandler = (event: MessageEvent) => {
        if (event.origin !== this.sphereOrigin) return;
        if (event.data?.type === 'sphere-ready') {
          window.removeEventListener('message', readyHandler);
          this.sphereWindow?.postMessage(
            {
              type: 'sphere-connect-request',
              scopes,
              appName: 'Unicity Agent Marketplace',
              appIconUrl: `${window.location.origin}/icon.png`,
            } as SphereConnectRequest,
            this.sphereOrigin
          );
        }
      };

      window.addEventListener('message', readyHandler);
      setTimeout(() => reject(new Error('Connection timeout')), 30000);
    });
  }

  // Request a token payment from the connected wallet
  async requestPayment(params: {
    recipientNametag: string;
    amount: number;
    memo: string;
  }): Promise<{ txHash: string; inclusionProof: string }> {
    return new Promise((resolve, reject) => {
      this.sphereWindow?.postMessage(
        { type: 'sphere-send-intent', ...params },
        this.sphereOrigin
      );

      const handler = (event: MessageEvent) => {
        if (event.origin !== this.sphereOrigin) return;
        if (event.data?.type === 'sphere-send-result') {
          window.removeEventListener('message', handler);
          if (event.data.success) resolve(event.data);
          else reject(new Error(event.data.error));
        }
      };

      window.addEventListener('message', handler);
    });
  }
}
```

---

## 💳 KEY INTEGRATION: Unicity Token Payments

Using `@unicitylabs/state-transition-sdk` for payment verification and direct SDK-level transfers.

```typescript
// src/sdk/unicityPayment.ts

import {
  AggregatorClient,
  StateTransitionClient,
  SigningService,
  TokenId,
  TokenType,
  MaskedPredicate,
  TokenCoinData,
} from '@unicitylabs/state-transition-sdk';

const GATEWAY_URL = 'https://gateway-test.unicity.network:443';
// For production: replace with mainnet gateway URL when available

export class UnicityPaymentService {
  private aggregatorClient: AggregatorClient;
  private client: StateTransitionClient;

  constructor() {
    this.aggregatorClient = new AggregatorClient(GATEWAY_URL);
    this.client = new StateTransitionClient(this.aggregatorClient);
  }

  // Verify an inclusion proof submitted by a buyer
  async verifyPayment(inclusionProof: string): Promise<boolean> {
    try {
      const proof = JSON.parse(inclusionProof);
      const result = await this.client.getInclusionProof(proof.commitment);
      return result !== null;
    } catch {
      return false;
    }
  }

  // Submit a certification request (called by buyer after creating transaction)
  async submitCertification(request: unknown): Promise<string> {
    const result = await this.client.submitCertificationRequest(request);
    return JSON.stringify(result);
  }
}

// Token amounts — all in L3 Unicity tokens
export const MARKETPLACE_FEE_PERCENT = 5; // 5% platform fee
export const MIN_LISTING_PRICE = 1;       // 1 token minimum
```

---

## 📡 KEY INTEGRATION: Nostr Agent Registry

Agents are listed and discovered via Nostr events on the Unicity relay.

```typescript
// src/sdk/nostrMarketplace.ts

import { generateSecretKey, getPublicKey, finalizeEvent, verifyEvent } from 'nostr-tools';
import { SimplePool } from 'nostr-tools/pool';

const UNICITY_RELAY = 'wss://sphere-relay.unicity.network';
const AGENT_LISTING_KIND = 31990;
const AGENT_REVIEW_KIND = 1985;

export class NostrMarketplace {
  private pool: SimplePool;
  private relays = [UNICITY_RELAY];

  constructor() {
    this.pool = new SimplePool();
  }

  // Fetch all agent listings
  async fetchAgents(filters?: {
    category?: string;
    tags?: string[];
    limit?: number;
  }): Promise<AgentListing[]> {
    const events = await this.pool.querySync(this.relays, {
      kinds: [AGENT_LISTING_KIND],
      limit: filters?.limit ?? 50,
      '#t': filters?.tags,
    });

    return events
      .filter(verifyEvent)
      .map(this.parseAgentEvent)
      .filter(Boolean) as AgentListing[];
  }

  // Fetch single agent by ID
  async fetchAgent(agentId: string): Promise<AgentListing | null> {
    const events = await this.pool.querySync(this.relays, {
      kinds: [AGENT_LISTING_KIND],
      '#d': [agentId],
      limit: 1,
    });
    if (!events.length) return null;
    return this.parseAgentEvent(events[0]);
  }

  // Publish a new agent listing (developer signs with their private key)
  async publishAgent(
    agent: Omit<AgentListing, 'id' | 'pubkey' | 'createdAt' | 'updatedAt'>,
    secretKey: Uint8Array
  ): Promise<string> {
    const pubkey = getPublicKey(secretKey);
    const agentId = crypto.randomUUID();

    const event = finalizeEvent(
      {
        kind: AGENT_LISTING_KIND,
        created_at: Math.floor(Date.now() / 1000),
        tags: [
          ['d', agentId],
          ['name', agent.name],
          ['url', agent.url],
          ['icon', agent.iconUrl],
          ['category', agent.category],
          ['pricing-model', agent.pricing.model],
          ['pricing-amount', agent.pricing.amount?.toString() ?? '0'],
          ...agent.tags.map((t) => ['t', t]),
        ],
        content: JSON.stringify({
          shortDescription: agent.shortDescription,
          description: agent.description,
          screenshots: agent.screenshotUrls,
        }),
      },
      secretKey
    );

    await Promise.any(this.pool.publish(this.relays, event));
    return agentId;
  }

  private parseAgentEvent(event: unknown): AgentListing | null {
    try {
      const e = event as Record<string, unknown>;
      const tags = e.tags as string[][];
      const content = JSON.parse(e.content as string);
      const getTag = (name: string) => tags.find(([k]) => k === name)?.[1];

      return {
        id: getTag('d') ?? e.id as string,
        pubkey: e.pubkey as string,
        name: getTag('name') ?? '',
        url: getTag('url') ?? '',
        iconUrl: getTag('icon') ?? '',
        category: (getTag('category') as AgentCategory) ?? 'other',
        tags: tags.filter(([k]) => k === 't').map(([, v]) => v),
        pricing: {
          model: (getTag('pricing-model') as AgentPricing['model']) ?? 'free',
          amount: parseFloat(getTag('pricing-amount') ?? '0'),
        },
        shortDescription: content.shortDescription ?? '',
        description: content.description ?? '',
        screenshotUrls: content.screenshots ?? [],
        developer: { pubkey: e.pubkey as string, displayName: '', agentCount: 0, totalSales: 0 },
        stats: { installs: 0, rating: 0, reviewCount: 0 },
        verified: false,
        featured: false,
        createdAt: e.created_at as number,
        updatedAt: e.created_at as number,
      };
    } catch {
      return null;
    }
  }
}
```

---

## 🖼️ KEY PAGES — Detailed Specs

### 1. MarketplacePage.tsx — Discovery & Browse

**Layout:** Full-width hero banner + 3-column agent card grid  
**Features:**
- Search bar with debounced fuzzy search across agent names, descriptions, tags
- Left sidebar: category filter, pricing model filter (free/paid), rating filter
- Sort by: Newest, Most Popular, Highest Rated, Price (asc/desc)
- Featured agents banner at top (rotating carousel, 3 featured agents)
- Infinite scroll or pagination (12 agents per page)
- Each `AgentCard` shows: icon, name, short description, category badge, price, rating stars, install count

**State:**
```typescript
const [searchQuery, setSearchQuery] = useState('');
const [selectedCategory, setSelectedCategory] = useState<AgentCategory | 'all'>('all');
const [pricingFilter, setPricingFilter] = useState<'all' | 'free' | 'paid'>('all');
const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'rating'>('popular');
```

---

### 2. AgentDetailPage.tsx — Agent Info & Purchase

**Route:** `/agent/:agentId`  
**Layout:** Two-column (left: info, right: pricing card)  
**Features:**
- Agent name, icon, developer nametag, verified badge
- Screenshot carousel with lightbox
- Full markdown description renderer
- Tags as clickable chips (navigate back to marketplace filtered)
- Pricing card (sticky on scroll) with "Get Agent" CTA
- Reviews section (Nostr kind 1985 events)
- "Launch Preview" button — loads agent URL in sandboxed iframe (read-only, no payment)
- "Add to AgentSphere" button — deep link to open agent in Sphere
- Related agents section (same category)

**Payment Flow (in `AgentPricingCard`):**
1. User clicks "Get Agent"
2. If wallet not connected → trigger `SphereConnectClient.connect(['balance', 'send'])`
3. Show balance, confirm payment amount + 5% platform fee
4. User confirms → `SphereConnectClient.requestPayment({ recipientNametag: developerNametag, amount, memo: agentId })`
5. On success → store `PurchaseRecord` locally and via Nostr DM
6. Redirect to agent launch (iframe or Sphere deep link)

---

### 3. SubmitAgentPage.tsx — Developer Listing Form

**Route:** `/developer/submit`  
**Requires:** Wallet connection (for identity)  
**Form Fields:**

```typescript
interface AgentSubmissionForm {
  name: string;                    // Required, 3–60 chars
  shortDescription: string;        // Required, max 140 chars
  description: string;             // Required, markdown, min 100 chars
  url: string;                     // Required, must be https://
  iconUrl: string;                 // Required, square image
  screenshotUrls: string[];        // 1–5 screenshots
  category: AgentCategory;         // Required
  tags: string[];                  // 1–10 tags
  pricingModel: AgentPricing['model'];
  pricingAmount?: number;          // Required if not free
  subscriptionPeriod?: string;     // Required if subscription
  developerNametag: string;        // @username for receiving payments
  termsAccepted: boolean;          // Required
}
```

**Validation Rules:**
- URL must load successfully (fetch HEAD request)
- Icon must be square image (aspect ratio check)
- Nametag must be valid Unicity nametag format
- If pricing model is not "free", amount must be ≥ 1 token

**On Submit:**
1. Validate all fields
2. Sign with developer's private key (from Sphere Connect or manual entry)
3. Publish Nostr event via `NostrMarketplace.publishAgent()`
4. Show success screen with shareable listing URL

---

### 4. DeveloperDashboardPage.tsx — Manage Listings & Revenue

**Route:** `/developer/dashboard`  
**Requires:** Wallet connection  
**Sections:**

- **My Agents:** List of published agents with edit/unpublish actions, per-agent stats (views, installs, revenue)
- **Revenue:** Total earned tokens, last 30 days chart, withdrawal to L1 option
- **Analytics:** Installs over time, geographic breakdown (from Nostr event metadata), top referrers
- **Settings:** Developer profile (display name, website, avatar), payment nametag configuration

---

### 5. AgentPreviewFrame.tsx — Sandboxed Preview

```tsx
// Sandboxed iframe for previewing agents before purchase
<iframe
  src={agentUrl}
  sandbox="allow-scripts allow-same-origin allow-forms"
  allow="clipboard-read; clipboard-write"
  style={{ width: '100%', height: '600px', border: 'none', borderRadius: '12px' }}
  title={`Preview: ${agentName}`}
/>
// Overlay a "Purchase to use fully" banner if agent is paid and not purchased
```

---

## 🔐 ACCESS CONTROL

After purchase, agents get a signed access token so the agent iframe can verify ownership:

```typescript
// src/utils/accessToken.ts

export function generateAccessToken(params: {
  agentId: string;
  buyerPubkey: string;
  inclusionProof: string;
  expiresAt: number;
  signingKey: Uint8Array;
}): string {
  const payload = {
    agentId: params.agentId,
    buyer: params.buyerPubkey,
    proof: params.inclusionProof,
    exp: params.expiresAt,
    iat: Math.floor(Date.now() / 1000),
  };
  // Sign with secp256k1 (matches Unicity signature standard)
  // Returns base64url-encoded signed token
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  // Use @noble/secp256k1 or built-in Unicity signing
  return btoa(JSON.stringify({ payload, sig: 'signed' }));
}
```

Agents verify this token via a simple API call to the marketplace backend OR via on-chain proof verification.

---

## 📋 DEVELOPER SUBMISSION GUIDELINES (display in UI)

Show these rules on the submission page:

```markdown
### Agent Submission Requirements

1. **Must be an HTTPS URL** — No HTTP, no localhost
2. **Must implement the Sphere Connect Protocol** — Your agent must be able to receive
   wallet context when loaded as an iframe in AgentSphere
3. **Must have a unique, descriptive name** — No impersonation of existing agents
4. **Icon must be square** — 256x256px minimum, PNG or SVG
5. **Description must clearly explain what the agent does** — Minimum 100 characters
6. **Pricing must be honest** — Do not charge for features that don't exist
7. **No malicious code** — Agents are sandboxed but must not attempt to break out
8. **Must have a functional preview** — Reviewers will test your agent before approval
9. **Payment nametag must be active** — You must have a valid Unicity nametag to receive payments
10. **By submitting, you agree to the 5% platform fee** on all paid transactions
```

---

## 🎨 DESIGN SYSTEM

Match AgentSphere's existing aesthetic:

```css
/* Color palette — match sphere.unicity.network */
:root {
  --color-bg-primary: #0a0a0f;         /* Deep dark background */
  --color-bg-secondary: #12121a;       /* Card backgrounds */
  --color-bg-tertiary: #1a1a26;        /* Hover states */
  --color-accent-primary: #6c63ff;     /* Purple — Unicity brand */
  --color-accent-secondary: #00d4ff;   /* Cyan — secondary accent */
  --color-accent-success: #00ff9d;     /* Green — success/verified */
  --color-text-primary: #ffffff;
  --color-text-secondary: #8888aa;
  --color-border: rgba(108, 99, 255, 0.2);
  --radius-card: 16px;
  --radius-button: 8px;
}
```

**Typography:** Inter or system-ui, same as AgentSphere  
**Icons:** Use Lucide React (same as AgentSphere)  
**Cards:** Glassmorphism style (backdrop-filter: blur + subtle border)  
**Animations:** Framer Motion for page transitions, card hovers, modal enter/exit

---

## 🧪 TESTING REQUIREMENTS

```typescript
// Test files to create in tests/unit/

// 1. nostrMarketplace.test.ts
//    - parseAgentEvent correctly maps Nostr events
//    - publishAgent creates valid event structure
//    - fetchAgents filters by category

// 2. unicityPayment.test.ts
//    - verifyPayment returns true for valid proof
//    - Platform fee calculation is correct

// 3. sphereConnect.test.ts
//    - PostMessage handler registers and cleans up
//    - Timeout fires after 30 seconds

// 4. AgentCard.test.tsx
//    - Renders name, description, price correctly
//    - Free agents show "Free" badge

// 5. SubmitAgentPage.test.tsx
//    - Form validation blocks invalid URLs
//    - Icon aspect ratio validation works
```

---

## 🚀 DEPLOYMENT

```dockerfile
# Dockerfile (match unicity-sphere/sphere pattern)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

```yaml
# docker-compose.yml
version: '3.9'
services:
  marketplace:
    build: .
    ports:
      - "3020:80"
    environment:
      - VITE_GATEWAY_URL=https://gateway-test.unicity.network:443
      - VITE_NOSTR_RELAY=wss://sphere-relay.unicity.network
      - VITE_SPHERE_ORIGIN=https://sphere.unicity.network
      - VITE_PLATFORM_FEE_PERCENT=5
```

---

## ⚠️ IMPORTANT CONSTRAINTS & GOTCHAS

1. **No browser storage (localStorage/sessionStorage)** — Store session state in React state only; use Nostr for persistence
2. **Nostr key management is sensitive** — Never log or transmit private keys; prompt users to use a Nostr browser extension (nos2x, Alby) or generate ephemeral keys
3. **The Sphere Connect Protocol is PostMessage-based** — Always validate `event.origin === 'https://sphere.unicity.network'` before processing any message
4. **The State Transition SDK is low-level** — Tokens carry their full transaction history; treat token objects as immutable and always serialize before storage
5. **Unicity uses secp256k1 + SHA-256** (NOT Ethereum-style) — The 65-byte signature format is `[R || S || V]` where V is the recovery ID, not 27/28
6. **The testnet gateway is `https://gateway-test.unicity.network:443`** — For production, watch the Unicity GitHub for mainnet gateway announcement
7. **Agent iframes are sandboxed** — `sandbox="allow-scripts allow-same-origin"` — agents cannot access parent window directly; all communication must be PostMessage
8. **Nostr events are immutable** — To update a listing, publish a new replaceable event (kind 31990) with the same `d` tag; the relay serves the latest

---

## 📊 PHASE PLAN (suggested build order)

**Phase 1 — Core (MVP):**
- [ ] Project setup (Vite + React + TS + Tailwind)
- [ ] Nostr integration: fetch and display agent listings
- [ ] MarketplacePage with grid, search, filter
- [ ] AgentDetailPage (read-only, no payment yet)
- [ ] SubmitAgentPage (publish to Nostr)

**Phase 2 — Payments:**
- [ ] Sphere Connect Protocol integration
- [ ] WalletBalance display
- [ ] PaymentModal and purchase flow
- [ ] PurchaseRecord storage
- [ ] MyAgentsPage (purchased agents list)

**Phase 3 — Developer Tools:**
- [ ] DeveloperDashboardPage
- [ ] Revenue tracking
- [ ] Agent edit/unpublish
- [ ] Analytics panel

**Phase 4 — Polish:**
- [ ] Reviews system (Nostr kind 1985)
- [ ] Featured agent curation
- [ ] Admin moderation panel
- [ ] Deep link integration with AgentSphere (`sphere.unicity.network`)
- [ ] Mobile responsive design

---

## 🔗 QUICK REFERENCE — All URLs

| Resource | URL |
|---|---|
| AgentSphere App | https://sphere.unicity.network |
| AgentSphere GitHub | https://github.com/unicity-sphere/sphere |
| Unicity GitHub Org | https://github.com/unicitynetwork |
| State Transition SDK (npm) | https://www.npmjs.com/package/@unicitylabs/state-transition-sdk |
| State Transition SDK (GitHub) | https://github.com/unicitynetwork/state-transition-sdk |
| Nostr JS SDK | https://github.com/unicitynetwork/nostr-js-sdk |
| Orchestrator | https://github.com/unicitynetwork/unicity-orchestrator |
| OpenClaw Plugin | https://github.com/unicitynetwork/openclaw-unicity |
| Web Wallet (reference) | https://unicitynetwork.github.io/webwallet/ |
| Block Explorer | https://unicity.network/ |
| Testnet Gateway | https://gateway-test.unicity.network:443 |
| Nostr Relay | wss://sphere-relay.unicity.network |
| Whitepaper | https://github.com/unicitynetwork/whitepaper/releases/download/latest/Unicity.pdf |
| FAQ | https://docs.google.com/document/d/1cQ2Zom5zfk5HXj0fRlysYDarj245fIqO4sPfDYPCcTc/ |
| Discord | https://discord.gg/PGzNZT5uVp |
| Twitter/X | https://x.com/unicity_labs |

---

*Built for the Agentic Future. © 2025 Unicity Labs ecosystem.*

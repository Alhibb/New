export type AgentCategory =
    | 'trading'
    | 'gaming'
    | 'defi'
    | 'data'
    | 'social'
    | 'developer-tools'
    | 'productivity'
    | 'other';

export interface AgentPricing {
    model: 'free' | 'one-time' | 'subscription' | 'pay-per-use';
    amount?: number;                            // UCT tokens
    subscriptionPeriod?: 'daily' | 'weekly' | 'monthly';
}

export interface AgentStats {
    installs: number;
    rating: number;               // 0–5
    reviewCount: number;
}

export interface AgentListing {
    id: string;                        // Nostr event ID
    pubkey: string;                    // Developer Nostr pubkey (= Sphere identity)
    name: string;
    shortDescription: string;          // 140 chars max
    description: string;               // Full markdown
    url: string;                       // Agent iframe URL (https://)
    iconUrl: string;
    screenshotUrls: string[];
    category: AgentCategory;
    tags: string[];
    pricing: AgentPricing;
    developerNametag: string;          // @username for payments
    stats: AgentStats;
    verified: boolean;
    featured: boolean;
    createdAt: number;
}

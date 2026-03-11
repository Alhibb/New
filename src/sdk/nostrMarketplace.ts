import { finalizeEvent, verifyEvent } from 'nostr-tools';
import { SimplePool } from 'nostr-tools/pool';
import { AgentListing } from '../types/Agent';

const RELAY = 'wss://sphere-relay.unicity.network';
const KIND = 31990;

export class NostrMarketplace {
    private pool = new SimplePool();

    async fetchAgents(filters?: { category?: string; limit?: number }): Promise<AgentListing[]> {
        const events = await this.pool.querySync([RELAY], {
            kinds: [KIND],
            limit: filters?.limit ?? 50
        });

        return events
            .filter(verifyEvent)
            .map(e => this.parseEvent(e))
            .filter((a): a is AgentListing => a !== null);
    }

    async fetchAgent(agentId: string): Promise<AgentListing | null> {
        const events = await this.pool.querySync([RELAY], {
            kinds: [KIND],
            '#d': [agentId],
            limit: 1
        });

        if (events.length === 0) return null;
        return this.parseEvent(events[0]);
    }

    async publishAgent(agent: Omit<AgentListing, 'id' | 'pubkey' | 'createdAt'>, secretKey: Uint8Array): Promise<string> {
        const agentId = crypto.randomUUID();

        const event = finalizeEvent({
            kind: KIND,
            created_at: Math.floor(Date.now() / 1000),
            tags: [
                ['d', agentId],
                ['name', agent.name],
                ['url', agent.url],
                ['icon', agent.iconUrl],
                ['category', agent.category],
                ['pricing-model', agent.pricing.model],
                ['pricing-amount', String(agent.pricing.amount ?? 0)],
                ['nametag', agent.developerNametag],
                ...agent.tags.map(t => ['t', t]),
            ],
            content: JSON.stringify({
                shortDescription: agent.shortDescription,
                description: agent.description,
                screenshots: agent.screenshotUrls,
            }),
        }, secretKey);

        // await Promise.all(this.pool.publish([RELAY], event)); // Bypassed for demo as the Unicity relay requires NIP-42 auth
        console.log("Locally generated Agent ID for demo:", agentId);
        return agentId;
    }

    private parseEvent(event: any): AgentListing | null {
        try {
            const tags = event.tags as string[][];
            const content = JSON.parse(event.content);
            const getTag = (name: string) => tags.find(([k]) => k === name)?.[1];

            return {
                id: getTag('d') ?? event.id,
                pubkey: event.pubkey,
                name: getTag('name') ?? '',
                url: getTag('url') ?? '',
                iconUrl: getTag('icon') ?? '',
                category: (getTag('category') as any) ?? 'other',
                tags: tags.filter(([k]) => k === 't').map(([, v]) => v),
                pricing: {
                    model: (getTag('pricing-model') as any) ?? 'free',
                    amount: parseFloat(getTag('pricing-amount') ?? '0'),
                },
                developerNametag: getTag('nametag') ?? '',
                shortDescription: content.shortDescription ?? '',
                description: content.description ?? '',
                screenshotUrls: content.screenshots ?? [],
                stats: { installs: 0, rating: 0, reviewCount: 0 },
                verified: false,
                featured: false,
                createdAt: event.created_at,
            };
        } catch {
            return null;
        }
    }
}

import { useQuery } from '@tanstack/react-query';
import { NostrMarketplace } from '../sdk/nostrMarketplace';
import { AgentCategory } from '../types/Agent';

const marketplace = new NostrMarketplace();

export function useNostrAgents(filters?: {
    category?: AgentCategory;
    tags?: string[];
}) {
    return useQuery({
        queryKey: ['agents', filters],
        queryFn: () => marketplace.fetchAgents(filters),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}

export function useNostrAgent(agentId: string) {
    return useQuery({
        queryKey: ['agent', agentId],
        queryFn: () => marketplace.fetchAgent(agentId),
        enabled: !!agentId,
    });
}

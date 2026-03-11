import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NostrMarketplace } from '../sdk/nostrMarketplace';
import { Review } from '../types/Agent';

const marketplace = new NostrMarketplace();

export function useReviews(agentId: string) {
    const queryClient = useQueryClient();

    const { data: reviews, isLoading, error } = useQuery({
        queryKey: ['reviews', agentId],
        queryFn: () => marketplace.fetchReviews(agentId),
        enabled: !!agentId,
    });

    const publishReview = useMutation({
        mutationFn: ({ rating, content, secretKey }: { rating: number, content: string, secretKey: Uint8Array }) =>
            marketplace.publishReview({ agentId, rating, content }, secretKey),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reviews', agentId] });
            queryClient.invalidateQueries({ queryKey: ['agent', agentId] });
        },
    });

    return {
        reviews: reviews as Review[] | undefined,
        isLoading,
        error,
        publishReview
    };
}

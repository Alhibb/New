import {
    AggregatorClient,
    StateTransitionClient,
} from '@unicitylabs/state-transition-sdk';
import { GATEWAY_URL } from '../config/constants';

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

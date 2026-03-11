import { PostMessageTransport, ExtensionTransport } from '@unicitylabs/sphere-sdk/connect/browser';
import type { ConnectTransport } from '@unicitylabs/sphere-sdk/connect';
import { isInIframe, hasExtension } from './detection';

export function buildTransport(): ConnectTransport | null {
    if (isInIframe()) {
        // P1 (PRODUCTION): App is running as iframe inside AgentSphere
        return PostMessageTransport.forClient();
    }

    if (hasExtension()) {
        // P2: User has Sphere browser extension installed
        return ExtensionTransport.forClient();
    }

    // P3: Standalone — requires manual handling in UI (WalletGate)
    // For now, we return null or a specific error indicator so WalletGate can handle it
    return null;
}

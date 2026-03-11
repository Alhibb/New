import { ConnectClient } from '@unicitylabs/sphere-sdk/connect';
import { buildTransport } from './transport';

const DAPP_INFO = {
    name: 'Unicity Agent Marketplace',
    icon: `${window.location.origin}/icon.png`,
    url: window.location.origin,
};

let _client: ConnectClient | null = null;

export async function getConnectClient(silent: boolean = false): Promise<ConnectClient> {
    if (_client) return _client;

    const transport = buildTransport();

    if (!transport) {
        throw new Error('NOT_IN_SPHERE');
    }

    _client = new ConnectClient({
        transport,
        dapp: DAPP_INFO,
        silent,
        permissions: [
            'identity:read',
            'balance:read',
            'l1:read',
            'assets:read',
            'tokens:read',
            'transfer:request'
        ] as any[]
    });

    return _client;
}

export function resetClient() {
    _client = null;
}

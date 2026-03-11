import { useState, useEffect, useCallback, useRef } from 'react';
import { getConnectClient, resetClient } from '../lib/connectClient';
import { getEnvironment } from '../lib/detection';

export type WalletStatus = 'detecting' | 'not-in-sphere' | 'disconnected' | 'connecting' | 'connected' | 'error';

export interface WalletState {
    status: WalletStatus;
    environment: 'iframe' | 'extension' | 'standalone';
    address: string;
    nametag: string;
    balance: number;
    l1Balance: number;
    assets: any[];
    error: string | null;
}

export function useWallet() {
    const [state, setState] = useState<WalletState>({
        status: 'detecting',
        environment: getEnvironment(),
        address: '',
        nametag: '',
        balance: 0,
        l1Balance: 0,
        assets: [],
        error: null,
    });

    const clientRef = useRef<any>(null);
    const cancelledRef = useRef(false);

    const refreshData = useCallback(async () => {
        const client = clientRef.current;
        if (!client || cancelledRef.current) return;

        // Individual try/catch for each query to prevent cascading failures
        const fetchIdentity = async () => {
            try { return await client.query('sphere_getIdentity'); }
            catch (e) { console.error('Identity fetch failed:', e); return null; }
        };

        const fetchBalance = async () => {
            try {
                const res = await client.query('sphere_getBalance') as any;
                // Resilient parsing: handle available, pending, or raw balance as string/number
                const val = res?.available ?? res?.balance ?? 0;
                return typeof val === 'string' ? parseFloat(val) : val;
            } catch (e) { console.error('Balance fetch failed:', e); return 0; }
        };

        const fetchL1Balance = async () => {
            try {
                const res = await client.query('sphere_l1GetBalance') as any;
                const val = res?.balance ?? res?.total ?? 0;
                return typeof val === 'string' ? parseFloat(val) : val;
            } catch (e) { console.error('L1 Balance fetch failed:', e); return 0; }
        };

        const fetchAssets = async () => {
            try {
                const res = await client.query('sphere_getAssets') as any;
                // Handle different response formats (items array or raw result)
                const items = res?.items ?? (Array.isArray(res) ? res : []);
                return items.filter((a: any) => a.token !== 'UCT');
            } catch (e) { console.error('Assets fetch failed:', e); return []; }
        };

        const [identity, balance, l1Balance, assetsList] = await Promise.all([
            fetchIdentity(),
            fetchBalance(),
            fetchL1Balance(),
            fetchAssets()
        ]);

        if (!cancelledRef.current) {
            setState(s => ({
                ...s,
                status: 'connected',
                address: identity?.address ?? s.address,
                nametag: identity?.nametag ?? s.nametag,
                balance: balance as number,
                l1Balance: l1Balance as number,
                assets: assetsList as any[],
                error: null,
            }));
        }
    }, []);

    useEffect(() => {
        cancelledRef.current = false;

        async function tryAutoConnect() {
            const env = getEnvironment();
            setState(s => ({ ...s, environment: env }));

            if (env === 'standalone') {
                setState(s => ({ ...s, status: 'not-in-sphere' }));
                return;
            }

            try {
                const client = await getConnectClient(true);
                clientRef.current = client;

                await client.connect();
                if (cancelledRef.current) return;

                await refreshData();

                client.on('balance:updated', () => refreshData());
                client.on('session:expired', () => {
                    if (!cancelledRef.current) {
                        setState(s => ({
                            ...s,
                            status: 'disconnected',
                            address: '',
                            nametag: '',
                            balance: 0,
                            l1Balance: 0,
                            assets: []
                        }));
                    }
                    resetClient();
                });

            } catch (err: any) {
                if (cancelledRef.current) return;
                if (err?.message === 'NOT_IN_SPHERE') {
                    setState(s => ({ ...s, status: 'not-in-sphere' }));
                } else {
                    setState(s => ({ ...s, status: 'disconnected' }));
                }
            }
        }

        tryAutoConnect();
        return () => { cancelledRef.current = true; };
    }, [refreshData]);

    const connect = useCallback(async () => {
        setState(s => ({ ...s, status: 'connecting', error: null }));
        try {
            resetClient();
            const client = await getConnectClient(false);
            clientRef.current = client;
            await client.connect();
            await refreshData();
        } catch (err: any) {
            setState(s => ({ ...s, status: 'error', error: err?.message ?? 'Connection failed' }));
        }
    }, [refreshData]);

    const sendPayment = useCallback(async (params: {
        to: string;
        amount: number;
        memo: string;
    }) => {
        const client = clientRef.current;
        if (!client) throw new Error('Not connected');
        return client.intent('send', { ...params, currency: 'UCT' });
    }, []);

    return {
        ...state,
        isConnected: state.status === 'connected',
        isInSphere: state.environment !== 'standalone',
        connect,
        sendPayment,
        refreshBalance: refreshData,
    };
}

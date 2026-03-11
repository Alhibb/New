import { useWallet } from '../../hooks/useWallet';
import { Wallet, LogOut, Loader2 } from 'lucide-react';

export default function ConnectWalletButton() {
    const { isConnected, isConnecting, nametag, connect, disconnect } = useWallet();

    if (isConnected) {
        return (
            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-accent-primary uppercase tracking-widest">Connected</span>
                    <span className="text-sm font-black italic">{nametag}</span>
                </div>
                <button
                    onClick={disconnect}
                    className="p-2 rounded-xl bg-bg-tertiary hover:bg-red-500/10 hover:text-red-500 transition-all border border-border-accent"
                    title="Disconnect Wallet"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={() => connect()}
            disabled={isConnecting}
            className="flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-accent-primary hover:bg-accent-primary/90 text-white font-black italic shadow-lg shadow-accent-primary/20 transition-all disabled:opacity-50"
        >
            {isConnecting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                <Wallet className="w-5 h-5" />
            )}
            {isConnecting ? 'Connecting...' : 'Connect Sphere'}
        </button>
    );
}

import { useWallet } from '../../hooks/useWallet';
import { Coins } from 'lucide-react';

export default function WalletBalance() {
    const { isConnected, balance } = useWallet();

    if (!isConnected) return null;

    return (
        <div className="glass px-4 py-2 rounded-xl flex items-center gap-3 border-accent-secondary/20 bg-accent-secondary/5">
            <div className="p-1.5 rounded-lg bg-accent-secondary/20 text-accent-secondary">
                <Coins className="w-4 h-4" />
            </div>
            <div>
                <p className="text-[10px] uppercase font-bold text-text-secondary leading-none mb-1">Balance</p>
                <p className="text-sm font-black italic tabular-nums leading-none">
                    {balance.toLocaleString()} <span className="text-accent-secondary text-[10px] not-italic">U</span>
                </p>
            </div>
        </div>
    );
}

import { useWallet } from '../../hooks/useWallet';
import { useState } from 'react';

export function WalletBar() {
    const { status, nametag, balance, assets, connect, environment } = useWallet();
    const [isOpen, setIsOpen] = useState(false);

    if (environment === 'standalone') {
        return (
            <a
                className="btn-connect"
                href="https://sphere.unicity.network"
                target="_blank"
                rel="noreferrer"
            >
                <i className="fa-solid fa-arrow-up-right-from-square"></i> Open in Sphere
            </a>
        );
    }

    if (status !== 'connected') {
        return (
            <button className="btn-connect" onClick={connect}>
                <i className="fa-solid fa-wallet"></i>
                {status === 'connecting' ? 'Connecting...' : 'Connect Wallet'}
            </button>
        );
    }

    return (
        <div className={`wallet-bar ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span className="dot green"></span>
            <span className="balance">{balance.toFixed(2)} UCT</span>
            <span className="nametag">{nametag}</span>
            <i className="fa-solid fa-chevron-down text-text-muted text-xs"></i>

            {/* Note: Full dropdown menu implementation will be added later if needed */}
        </div>
    );
}

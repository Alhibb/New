import { useWallet } from '../../hooks/useWallet';

export function WalletGate({ children, requireConnected }: { children: React.ReactNode; requireConnected?: boolean }) {
    const { status, environment, connect } = useWallet();

    const isConnected = status === 'connected';

    // If connected, just render the app normally
    if (isConnected) {
        return <>{children}</>;
    }

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* The actual app beneath, blurred and un-clickable if not connected */}
            <div style={{ filter: 'blur(12px)', pointerEvents: 'none', opacity: 0.8, height: '100%' }}>
                {children}
            </div>

            {/* The Overlay */}
            <div className="wallet-gate-overlay">
                <div className="wallet-gate-card">
                    <i className="fa-solid fa-robot logo-icon"></i>
                    <h2>AGENTSPHERE MARKETPLACE</h2>
                    <p className="subtitle">
                        Connect your Sphere wallet to<br />discover and purchase AI agents.
                    </p>

                    {environment === 'standalone' ? (
                        <>
                            <a href="https://sphere.unicity.network" target="_blank" rel="noreferrer" className="btn-primary" style={{ marginTop: '24px' }}>
                                Open in AgentSphere <i className="fa-solid fa-arrow-right" style={{ marginLeft: '8px' }}></i>
                            </a>
                            <p className="help-text">
                                Running inside AgentSphere? Your wallet<br />connects automatically.<br />Otherwise: open in Sphere to connect.
                            </p>
                        </>
                    ) : (
                        <button className="btn-primary" onClick={connect} style={{ marginTop: '24px' }}>
                            <i className="fa-solid fa-wallet" style={{ marginRight: '8px' }}></i>
                            {status === 'connecting' ? 'Connecting...' : 'Connect Wallet'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

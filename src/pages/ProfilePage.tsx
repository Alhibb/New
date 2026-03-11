import { useWallet } from '../hooks/useWallet';
import '../styles/profile.css';

const MOCK_ACTIVITY = [
    {
        id: 1,
        type: 'received',
        title: 'Received',
        agent: '',
        amount: '+5.00 UCT',
        time: '2h ago',
        icon: 'fa-solid fa-arrow-down-left'
    },
    {
        id: 2,
        type: 'launched',
        title: 'Launched',
        agent: 'GPT Research',
        amount: '0.00 UCT',
        time: '3h ago',
        icon: 'fa-solid fa-rocket'
    },
    {
        id: 3,
        type: 'purchased',
        title: 'Purchased',
        agent: 'Image Gen',
        amount: '-0.00 UCT', // Assuming free template or already paid
        time: '1d ago',
        icon: 'fa-solid fa-circle-check'
    },
    {
        id: 4,
        type: 'sent',
        title: 'Sent',
        agent: '',
        amount: '-40.00 UCT',
        time: '2d ago',
        icon: 'fa-solid fa-arrow-up-right'
    }
];

export default function ProfilePage() {
    const { nametag, balance, l1Balance, assets, address, status } = useWallet();

    const initial = nametag ? nametag.charAt(1).toUpperCase() : 'U';

    const copyAddress = () => {
        if (address) {
            navigator.clipboard.writeText(address);
            alert('Address copied!');
        }
    };

    // Helper to format large balances (helpful for high UCT values)
    const formatAmount = (val: number, symbol: string) => {
        if (val === 0) return `0.00 ${symbol}`;
        if (val > 1000000) return `${(val / 1000000).toFixed(2)}M ${symbol}`;
        if (val > 1000) return `${(val / 1000).toFixed(2)}K ${symbol}`;
        return `${val.toFixed(2)} ${symbol}`;
    };

    return (
        <div className="profile-container">
            <div className="profile-card">
                <div className="profile-header">
                    <div className="profile-identity">
                        <div className="profile-avatar">{initial}</div>
                        <div className="profile-info">
                            <h1>
                                <span style={{ color: 'var(--orange)' }}>🟠</span> {nametag || '@user'}
                            </h1>
                            <div className="profile-address mono">
                                {address ? `${address.substring(0, 8)}...${address.substring(address.length - 4)}` : '0x...'}
                                <button onClick={copyAddress} title="Copy Address">
                                    <i className="fa-regular fa-copy"></i>
                                </button>
                            </div>
                            <div className="profile-member-since">
                                Member since Mar 2025
                            </div>
                        </div>
                    </div>
                    <button className="btn-manage" onClick={() => alert('Profile editing coming soon!')}>Edit Profile</button>
                </div>

                <div className="profile-balances">
                    <div className="balance-box">
                        <div className="balance-box-title">UCT BALANCE (L3)</div>
                        <div className="balance-box-amount" title={balance.toString()}>
                            {formatAmount(balance, 'UCT')}
                        </div>
                    </div>
                    <div className="balance-box">
                        <div className="balance-box-title">ALPHA BALANCE (L1)</div>
                        <div className="balance-box-amount" style={{ color: 'var(--amber)' }} title={l1Balance.toString()}>
                            {formatAmount(l1Balance, 'ALPHA')}
                        </div>
                    </div>
                    <div className="balance-box">
                        <div className="balance-box-title">TOTAL EARNED</div>
                        <div className="balance-box-amount text-primary" style={{ color: 'var(--text-primary)' }}>87.50 UCT</div>
                    </div>
                </div>
            </div>

            <div className="assets-section">
                <h2 className="activity-header">
                    <i className="fa-solid fa-coins"></i> OTHER ASSETS
                </h2>
                {assets.length > 0 ? (
                    <div className="assets-grid">
                        {assets.map((asset, i) => (
                            <div key={i} className="asset-card">
                                <div className="asset-icon">
                                    <i className={asset.token?.includes('Faucet') ? 'fa-solid fa-faucet-drip' : 'fa-solid fa-circle-nodes'}></i>
                                </div>
                                <div className="asset-info">
                                    <div className="asset-name">{asset.name || asset.token}</div>
                                    <div className="asset-symbol">{asset.token}</div>
                                </div>
                                <div className="asset-balance">
                                    <div className="asset-amount">{asset.amount || asset.balance || 0}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state" style={{
                        padding: '40px',
                        textAlign: 'center',
                        background: 'var(--bg-card)',
                        border: '1px dashed var(--border)',
                        borderRadius: 'var(--radius-lg)',
                        color: 'var(--text-muted)'
                    }}>
                        <p>No other assets detected in this wallet.</p>
                        <p style={{ fontSize: '13px' }}>Tip: Use the Sphere Wallet's faucet to request test tokens.</p>
                    </div>
                )}
            </div>

            <h2 className="activity-header" style={{ marginTop: '40px' }}>
                <i className="fa-solid fa-clock-rotate-left"></i> ACTIVITY HISTORY
            </h2>

            <div className="activity-list">
                {MOCK_ACTIVITY.map(item => (
                    <div key={item.id} className="activity-row">
                        <div className={`activity-icon ${item.type}`}>
                            <i className={item.icon}></i>
                        </div>
                        <div className="activity-details">
                            <div className="activity-title">{item.title}</div>
                            {item.agent && <div className="activity-agent mono">{item.agent}</div>}
                        </div>
                        <div className="activity-amounts">
                            <div className={`activity-amount ${item.type === 'received' ? 'positive' :
                                item.type === 'sent' ? 'negative' : 'neutral'
                                }`}>
                                {item.amount}
                            </div>
                            <div className="activity-time">{item.time}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

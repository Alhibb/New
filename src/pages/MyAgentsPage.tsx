import { useNavigate } from 'react-router-dom';
import { useWallet } from '../hooks/useWallet';
import '../styles/my-agents.css';

export default function MyAgentsPage() {
    const navigate = useNavigate();
    const { nametag } = useWallet();

    const MOCK_PURCHASED = [
        {
            id: '3',
            name: 'Solana Arbitrage Bot',
            shortDescription: 'Monitors DEXs on SOL and executes triangular arbitrage.',
            category: 'web3',
            creator: { nametag: '@charlie' },
            stats: { rating: 4.5, reviewCount: 15 }
        }
    ];

    const MOCK_DEPLOYED = [
        {
            id: '4',
            name: 'Python Code Reviewer',
            status: 'live',
            publishedAt: '3 days ago',
            performance: { sales: 42, earned: 12.5 },
            category: 'devtools',
            creator: { nametag: nametag || '@user' }
        }
    ];

    return (
        <div className="dashboard-container">
            {/* My Purchased Agents Section */}
            <h2 className="section-header">
                My Purchased Agents ({MOCK_PURCHASED.length})
            </h2>

            {MOCK_PURCHASED.length === 0 ? (
                <div className="empty-state">
                    <i className="fa-solid fa-box-open" style={{ fontSize: '48px', color: 'var(--orange-glow)' }}></i>
                    <h3>No agents yet</h3>
                    <p>Browse the marketplace and purchase your first AI agent.</p>
                    <button className="btn-primary" onClick={() => navigate('/')}>
                        <i className="fa-solid fa-store"></i> Browse Agents
                    </button>
                </div>
            ) : (
                <div className="agent-grid" style={{ marginBottom: '64px' }}>
                    {MOCK_PURCHASED.map(agent => (
                        <div key={agent.id} className="agent-card">
                            <div className="agent-card-img">
                                <i className="fa-solid fa-link" style={{ fontSize: '48px', color: 'var(--orange)' }}></i>
                            </div>
                            <div className="agent-card-body">
                                <div className="agent-card-top">
                                    <span className="mono" style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                                        Web3
                                    </span>
                                    <span className="mono text-amber" style={{ fontSize: '12px', color: 'var(--amber)' }}>
                                        <i className="fa-solid fa-star"></i> {agent.stats.rating}
                                    </span>
                                </div>
                                <h3 className="agent-title">{agent.name}</h3>
                                <p className="agent-desc">{agent.shortDescription}</p>
                                <div className="agent-creator">
                                    <span>by <span className="mono text-primary">{agent.creator.nametag}</span></span>
                                </div>
                                <button className="btn-launch owned" style={{ width: '100%' }} onClick={() => alert('Launching agent...')}>
                                    <i className="fa-solid fa-play"></i> Launch
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* My Deployed Agents Section */}
            <h2 className="section-header" style={{ marginTop: '32px' }}>
                My Deployed Agents ({MOCK_DEPLOYED.length})
            </h2>

            {/* Earnings Summary Card */}
            <div className="earnings-card">
                <div className="earnings-card-title">
                    💰 TOTAL EARNINGS
                </div>
                <div className="earnings-amount">87.50 UCT</div>
                <div className="earnings-sub">this month</div>
                <div className="earnings-stats mono text-muted">
                    <span>42 sales</span>
                    <span>·</span>
                    <span>3 agents</span>
                    <span>·</span>
                    <span>★ 4.7 avg rating</span>
                </div>
            </div>

            {/* Deployed List */}
            <div>
                {MOCK_DEPLOYED.map(agent => (
                    <div key={agent.id} className="deployed-row">
                        <div className="deployed-icon">
                            <i className="fa-solid fa-code"></i>
                        </div>
                        <div className="deployed-content">
                            <div className="deployed-header">
                                <h3 className="deployed-title">{agent.name}</h3>
                                <span className="mono" style={{ fontSize: '12px', color: 'var(--green)', fontWeight: 700 }}>
                                    ● LIVE
                                </span>
                            </div>
                            <div className="deployed-meta mono">
                                Published {agent.publishedAt} · {agent.performance.sales} sales · {agent.performance.earned} UCT earned
                            </div>
                            <div className="deployed-actions">
                                <button className="deployed-action-btn" onClick={() => alert('Editing listing...')}>
                                    <i className="fa-solid fa-pen" style={{ marginRight: '6px' }}></i> Edit Listing
                                </button>
                                <button className="deployed-action-btn" onClick={() => alert('Opening analytics...')}>
                                    <i className="fa-solid fa-chart-line" style={{ marginRight: '6px' }}></i> View Analytics
                                </button>
                                <button className="deployed-action-btn" onClick={() => {
                                    if (confirm('Are you sure you want to take down this agent?')) {
                                        alert('Agent taken down successfully.');
                                    }
                                }}>
                                    <i className="fa-solid fa-ban" style={{ marginRight: '6px' }}></i> Take Down
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

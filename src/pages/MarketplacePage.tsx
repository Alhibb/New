import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../hooks/useWallet';

const CATEGORIES = [
    { id: 'all', label: 'All', icon: 'fa-solid fa-grid-2' },
    { id: 'chat', label: 'Chat', icon: 'fa-solid fa-comments' },
    { id: 'image', label: 'Image', icon: 'fa-solid fa-image' },
    { id: 'data', label: 'Data', icon: 'fa-solid fa-chart-bar' },
    { id: 'web3', label: 'Web3', icon: 'fa-solid fa-link' },
    { id: 'devtools', label: 'Dev Tools', icon: 'fa-solid fa-code' },
    { id: 'writing', label: 'Writing', icon: 'fa-solid fa-pen-nib' },
    { id: 'audio', label: 'Audio', icon: 'fa-solid fa-music' },
];

const MOCK_AGENTS = [
    {
        id: '1',
        name: 'GPT-4 Research Assistant',
        shortDescription: 'Searches web, summarizes and cites sources autonomously.',
        description: 'The most capable research agent on the platform. It can break down complex topics, crawl the web natively, and synthesize multi-source intelligence into clean, cited markdown reports.',
        category: 'chat',
        pricing: { model: 'per_session', amount: 5.00 },
        creator: { nametag: '@alice' },
        stats: { rating: 4.8, reviewCount: 42, trending: true },
        owned: false,
    },
    {
        id: '2',
        name: 'Midjourney Prompt Crafter',
        shortDescription: 'Generates ultra-realistic prompts for Midjourney / DALL-E.',
        description: 'Need better images? This agent translates your simple ideas into highly structured, paramterized Midjourney v6 prompts to guarantee stunning, photorealistic outputs.',
        category: 'image',
        pricing: { model: 'free', amount: 0 },
        creator: { nametag: '@bob' },
        stats: { rating: 4.9, reviewCount: 128, trending: false },
        owned: false,
    },
    {
        id: '3',
        name: 'Solana Arbitrage Bot',
        shortDescription: 'Monitors DEXs on SOL and executes triangular arbitrage.',
        description: 'A high-frequency trading bot that looks for price discrepancies across Jupiter, Raydium, and Orca. Requires API keys and active RPC nodes to run effectively.',
        category: 'web3',
        pricing: { model: 'subscription', amount: 50.00 },
        creator: { nametag: '@charlie' },
        stats: { rating: 4.5, reviewCount: 15, trending: true },
        owned: true,
    },
    {
        id: '4',
        name: 'Python Code Reviewer',
        shortDescription: 'Reviews GitHub PRs and suggests Pythonic improvements.',
        description: 'Hook this agent up to your GitHub org and it will automatically leave inline comments on incoming Pull Requests, catching bugs, anti-patterns, and security flaws.',
        category: 'devtools',
        pricing: { model: 'per_session', amount: 2.00 },
        creator: { nametag: '@dave' },
        stats: { rating: 4.2, reviewCount: 8, trending: false },
        owned: false,
        isOwn: true,
    }
];

function AgentModal({ agent, onClose, navigate }: { agent: any, onClose: () => void, navigate: any }) {
    const [isPurchasing, setIsPurchasing] = useState(false);
    const [isPurchased, setIsPurchased] = useState(agent.owned);
    const [activeTab, setActiveTab] = useState('ABOUT');

    const handlePurchase = () => {
        setIsPurchasing(true);
        setTimeout(() => {
            setIsPurchasing(false);
            setIsPurchased(true);
        }, 1500);
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-container" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><i className="fa-solid fa-xmark"></i></button>
                <div className="modal-header-actions">
                    <button className="modal-action-btn" onClick={() => alert('Saved to favorites!')}><i className="fa-solid fa-star"></i> Save</button>
                    <button className="modal-action-btn" onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Link copied to clipboard!');
                    }}><i className="fa-solid fa-link"></i> Share</button>
                </div>

                <div className="modal-carousel">
                    <i className={
                        agent.category === 'chat' ? 'fa-solid fa-comments' :
                            agent.category === 'image' ? 'fa-solid fa-image' :
                                agent.category === 'web3' ? 'fa-solid fa-link' :
                                    'fa-solid fa-code'
                    } style={{ fontSize: '80px', color: 'var(--orange-dim)' }}></i>
                    {/* Carousel Dots */}
                    <div style={{ position: 'absolute', bottom: '16px', display: 'flex', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--orange)' }} />
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--border-strong)' }} />
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--border-strong)' }} />
                    </div>
                </div>

                <div className="modal-body">
                    <div className="modal-meta-row">
                        <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                            <i className="fa-solid fa-folder-open"></i> {CATEGORIES.find(c => c.id === agent.category)?.label}
                        </span>
                        <span className="mono text-amber" style={{ color: 'var(--amber)' }}>
                            <i className="fa-solid fa-star"></i> {agent.stats.rating} ({agent.stats.reviewCount} reviews)
                        </span>
                        {agent.stats.trending && (
                            <span className="badge" style={{ color: 'var(--orange)', background: 'var(--orange-bg)' }}>
                                <i className="fa-solid fa-fire"></i> Popular
                            </span>
                        )}
                    </div>

                    <h2 className="modal-title">{agent.name}</h2>
                    <p className="modal-creator">by <span className="mono text-primary">{agent.creator.nametag}</span></p>

                    <p className="modal-quote">
                        "The most capable {agent.category} agent on the platform. Outstanding results."
                    </p>

                    <div className="modal-tabs">
                        <button className={`modal-tab ${activeTab === 'ABOUT' ? 'active' : ''}`} onClick={() => setActiveTab('ABOUT')}>ABOUT</button>
                        <button className={`modal-tab ${activeTab === 'REVIEWS' ? 'active' : ''}`} onClick={() => setActiveTab('REVIEWS')}>REVIEWS</button>
                        <button className={`modal-tab ${activeTab === 'TECHNICAL' ? 'active' : ''}`} onClick={() => setActiveTab('TECHNICAL')}>TECHNICAL</button>
                    </div>

                    {activeTab === 'ABOUT' && <p className="modal-desc">{agent.description}</p>}
                    {activeTab === 'REVIEWS' && (
                        <div className="modal-desc">
                            <p style={{ color: 'var(--text-secondary)' }}>Recent reviews for {agent.name}:</p>
                            <div style={{ marginTop: '12px' }}>
                                <div style={{ borderBottom: '1px solid var(--divider)', paddingBottom: '12px', marginBottom: '12px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span className="mono" style={{ color: 'var(--orange)' }}>@user_123</span>
                                        <span className="mono" style={{ color: 'var(--amber)' }}>★★★★★</span>
                                    </div>
                                    <p style={{ fontSize: '14px' }}>Incredible agent! Saved me hours of manual research. Highly recommend.</p>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span className="mono" style={{ color: 'var(--orange)' }}>@dev_master</span>
                                        <span className="mono" style={{ color: 'var(--amber)' }}>★★★★☆</span>
                                    </div>
                                    <p style={{ fontSize: '14px' }}>Work as expected. Integration was straightforward.</p>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'TECHNICAL' && (
                        <div className="modal-desc mono" style={{ fontSize: '13px' }}>
                            <p>{'>'} Model: GPT-4o-mini</p>
                            <p>{'>'} Protocol: Nostr NIP-89</p>
                            <p>{'>'} Kind: 31990</p>
                            <p>{'>'} Provider: Unicity L3</p>
                        </div>
                    )}

                    <div className="pricing-section">
                        <div className="pricing-title">PRICING TIERS</div>
                        <div className="pricing-row">
                            <span><i className="fa-regular fa-circle-dot" style={{ color: 'var(--orange)', marginRight: '8px' }}></i> Per Session</span>
                            <span className="mono">{agent.pricing.amount.toFixed(2)} UCT</span>
                        </div>
                        {agent.pricing.model !== 'free' && (
                            <>
                                <div className="pricing-row">
                                    <span><i className="fa-regular fa-circle" style={{ color: 'var(--text-muted)', marginRight: '8px' }}></i> Monthly <span className="badge" style={{ background: 'var(--green-dim)', color: 'var(--green)', marginLeft: '8px' }}>BEST VALUE</span></span>
                                    <span className="mono">{(agent.pricing.amount * 8).toFixed(2)} UCT</span>
                                </div>
                                <div className="pricing-row">
                                    <span><i className="fa-regular fa-circle" style={{ color: 'var(--text-muted)', marginRight: '8px' }}></i> Lifetime</span>
                                    <span className="mono">{(agent.pricing.amount * 30).toFixed(2)} UCT</span>
                                </div>
                            </>
                        )}
                    </div>

                    {isPurchased ? (
                        <button className="btn-purchase-full" style={{ background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid var(--green)' }}>
                            <i className="fa-solid fa-circle-check"></i> Purchased! Launch now →
                        </button>
                    ) : (
                        <button className="btn-purchase-full" onClick={handlePurchase} disabled={isPurchasing}>
                            {isPurchasing ? (
                                <><i className="fa-solid fa-circle-notch fa-spin"></i> Processing...</>
                            ) : (
                                <><i className="fa-solid fa-lock"></i> Purchase with Sphere Wallet — {agent.pricing.amount.toFixed(2)} UCT</>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function MarketplacePage() {
    const { status } = useWallet();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedAgent, setSelectedAgent] = useState<any | null>(null);

    const agentsToDisplay = MOCK_AGENTS.filter(a => selectedCategory === 'all' || a.category === selectedCategory);

    return (
        <div className="discover-tab">
            {/* Hero Banner */}
            <div className="hero-banner">
                <h1 className="hero-title">
                    <i className="fa-solid fa-robot" style={{ color: 'var(--orange)', marginRight: '16px' }}></i>
                    THE AI AGENT MARKETPLACE
                </h1>
                <p style={{ fontSize: '18px', color: 'var(--text-secondary)' }}>
                    Deploy, discover, and pay for AI agents<br />
                    powered by Unicity's trustless payment rails.
                </p>
                <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
                    <button className="btn-primary" onClick={() => {
                        const grid = document.querySelector('.filter-bar');
                        grid?.scrollIntoView({ behavior: 'smooth' });
                    }}><i className="fa-solid fa-rocket" style={{ marginRight: '8px' }}></i> Browse Agents</button>
                    <button className="btn-manage" style={{ border: '1px solid var(--orange)' }} onClick={() => navigate('/developer/submit')}><i className="fa-solid fa-plus" style={{ marginRight: '8px' }}></i> Deploy Your Agent</button>
                </div>

                <div className="hero-stats">
                    <span><span className="stat-number inline-block">127</span> agents</span>
                    <span>·</span>
                    <span><span className="stat-number inline-block">3,241</span> purchases</span>
                    <span>·</span>
                    <span><span className="stat-number inline-block">94</span> creators</span>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar">
                {CATEGORIES.map(c => (
                    <button
                        key={c.id}
                        className={`filter-pill ${selectedCategory === c.id ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(c.id)}
                    >
                        <i className={c.icon}></i> {c.label}
                    </button>
                ))}
            </div>

            {/* Agent Grid */}
            <div className="agent-grid">
                {agentsToDisplay.map((agent, i) => (
                    <div key={agent.id} className="agent-card" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => setSelectedAgent(agent)}>
                        <div className="agent-card-img">
                            <i className={
                                agent.category === 'chat' ? 'fa-solid fa-comments' :
                                    agent.category === 'image' ? 'fa-solid fa-image' :
                                        agent.category === 'web3' ? 'fa-solid fa-link' :
                                            'fa-solid fa-code'
                            } style={{ fontSize: '48px', color: 'var(--orange)' }}></i>
                        </div>
                        <div className="agent-card-body">
                            <div className="agent-card-top">
                                <span className="mono" style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                                    {CATEGORIES.find(c => c.id === agent.category)?.label}
                                </span>
                                <span className="mono text-amber" style={{ fontSize: '12px', color: 'var(--amber)' }}>
                                    <i className="fa-solid fa-star"></i> {agent.stats.rating} ({agent.stats.reviewCount})
                                </span>
                            </div>

                            <h3 className="agent-title">{agent.name}</h3>
                            <p className="agent-desc">{agent.shortDescription}</p>

                            <div className="agent-creator">
                                <span>by <span className="mono" style={{ color: 'var(--text-primary)' }}>{agent.creator.nametag}</span></span>
                                {agent.stats.trending && (
                                    <span className="badge" style={{ color: 'var(--orange)', background: 'var(--orange-bg)' }}>
                                        <i className="fa-solid fa-fire"></i> Popular
                                    </span>
                                )}
                            </div>

                            <div className="agent-footer">
                                <span className="price">
                                    {agent.pricing.model === 'free' ? '0.00 UCT' : `${agent.pricing.amount.toFixed(2)} UCT`}
                                </span>

                                {agent.isOwn ? (
                                    <button className="btn-manage" onClick={(e) => { e.stopPropagation(); navigate('/my-agents'); }}><i className="fa-solid fa-sliders"></i> Manage</button>
                                ) : agent.owned ? (
                                    <button className="btn-launch owned" onClick={(e) => { e.stopPropagation(); alert('Launching agent...'); }}><i className="fa-solid fa-play"></i> Launch</button>
                                ) : agent.pricing.model === 'free' ? (
                                    <button className="btn-launch free" onClick={(e) => { e.stopPropagation(); alert('Launching agent...'); }}><i className="fa-solid fa-rocket"></i> Launch Free</button>
                                ) : (
                                    <button className="btn-buy" onClick={(e) => { e.stopPropagation(); setSelectedAgent(agent); }}><i className="fa-solid fa-bolt"></i> {agent.pricing.amount.toFixed(2)} UCT</button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Overlay */}
            {
                selectedAgent && (
                    <AgentModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} navigate={navigate} />
                )
            }
        </div >
    );
}

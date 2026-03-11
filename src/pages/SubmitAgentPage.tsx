import { useState } from 'react';
import { useWallet } from '../hooks/useWallet';
import { useNavigate } from 'react-router-dom';
import '../styles/deploy.css';

export default function SubmitAgentPage() {
    const { nametag } = useWallet();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [form, setForm] = useState({
        name: '',
        shortDesc: '',
        category: 'chat',
        url: '',
        iconLink: '',
        tags: '',
        pricingModel: 'per_session',
        pricingAmount: 5.00
    });

    const submitForm = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            navigate('/my-agents');
        }, 1500);
    };

    return (
        <div className="deploy-container">
            <h1 className="hero-title" style={{ fontSize: '32px', marginBottom: '8px' }}>DEPLOY AGENT</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>List your AI agent on the Unicity network.</p>

            <div className="progress-indicator">
                <div className="progress-dots">
                    <div className={`progress-dot ${step >= 1 ? 'completed active' : ''}`}></div>
                    <div className={`progress-line ${step >= 2 ? 'completed' : ''}`}></div>
                    <div className={`progress-dot ${step >= 2 ? 'completed active' : ''}`}></div>
                    <div className={`progress-line ${step >= 3 ? 'completed' : ''}`}></div>
                    <div className={`progress-dot ${step >= 3 ? 'completed active' : ''}`}></div>
                </div>
                <span>
                    Step {step} of 3 — {
                        step === 1 ? 'Basic Info' :
                            step === 2 ? 'Pricing' : 'Preview & Submit'
                    }
                </span>
            </div>

            {step === 1 && (
                <div className="step-content">
                    <div className="form-group">
                        <label>Agent Name</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Code Review Bot" />
                    </div>
                    <div className="form-group">
                        <label>Short Description (80 chars max)</label>
                        <input maxLength={80} value={form.shortDesc} onChange={e => setForm({ ...form, shortDesc: e.target.value })} placeholder="What does it do?" />
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                            <option value="chat">Chat</option>
                            <option value="image">Image</option>
                            <option value="data">Data</option>
                            <option value="web3">Web3</option>
                            <option value="devtools">Dev Tools</option>
                            <option value="writing">Writing</option>
                            <option value="audio">Audio</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Agent URL (https required)</label>
                        <input type="url" value={form.url} onChange={e => setForm({ ...form, url: e.target.value })} placeholder="https://" />
                    </div>
                    <div className="form-group" style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ flex: 1 }}>
                            <label>Icon URL</label>
                            <input type="url" value={form.iconLink} onChange={e => setForm({ ...form, iconLink: e.target.value })} placeholder="https://" />
                        </div>
                        <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-md)', background: 'var(--bg-root)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 'auto' }}>
                            {form.iconLink ? <img src={form.iconLink} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Icon" /> : <i className="fa-solid fa-image" style={{ color: 'var(--text-muted)' }}></i>}
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Tags (comma separated)</label>
                        <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="ai, research, python" />
                    </div>

                    <div className="btn-nav" style={{ justifyContent: 'flex-end' }}>
                        <button className="btn-primary" onClick={() => setStep(2)}>Next Step <i className="fa-solid fa-arrow-right"></i></button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="step-content">
                    <div className="form-group">
                        <label>Pricing Model</label>
                        <div className="pricing-options">
                            <div className={`pricing-opt ${form.pricingModel === 'per_session' ? 'active' : ''}`} onClick={() => setForm({ ...form, pricingModel: 'per_session' })}>
                                <div className="pricing-opt-left">
                                    <div className="pricing-radio"></div>
                                    <span>Per Session</span>
                                </div>
                                {form.pricingModel === 'per_session' && (
                                    <div className="pricing-input-wrapper">
                                        <input type="number" className="pricing-input" value={form.pricingAmount} onChange={e => setForm({ ...form, pricingAmount: parseFloat(e.target.value) || 0 })} />
                                        <span className="mono">UCT</span>
                                    </div>
                                )}
                            </div>
                            <div className={`pricing-opt ${form.pricingModel === 'subscription' ? 'active' : ''}`} onClick={() => setForm({ ...form, pricingModel: 'subscription' })}>
                                <div className="pricing-opt-left">
                                    <div className="pricing-radio"></div>
                                    <span>Subscription (Monthly)</span>
                                </div>
                                {form.pricingModel === 'subscription' && (
                                    <div className="pricing-input-wrapper">
                                        <input type="number" className="pricing-input" value={form.pricingAmount} onChange={e => setForm({ ...form, pricingAmount: parseFloat(e.target.value) || 0 })} />
                                        <span className="mono">UCT / mo</span>
                                    </div>
                                )}
                            </div>
                            <div className={`pricing-opt ${form.pricingModel === 'free' ? 'active' : ''}`} onClick={() => setForm({ ...form, pricingModel: 'free', pricingAmount: 0 })}>
                                <div className="pricing-opt-left">
                                    <div className="pricing-radio"></div>
                                    <span>Free</span>
                                </div>
                                <span className="mono text-muted">0 UCT</span>
                            </div>
                            <div className={`pricing-opt ${form.pricingModel === 'custom' ? 'active' : ''}`} onClick={() => setForm({ ...form, pricingModel: 'custom' })}>
                                <div className="pricing-opt-left">
                                    <div className="pricing-radio"></div>
                                    <span>Custom Logic (Smart Contract)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-group" style={{ marginTop: '32px' }}>
                        <label>Your Nametag (payments sent here)</label>
                        <input disabled value={nametag} className="mono" style={{ color: 'var(--orange)' }} />
                    </div>

                    <div className="btn-nav">
                        <button className="btn-manage" onClick={() => setStep(1)}><i className="fa-solid fa-arrow-left"></i> Back</button>
                        <button className="btn-primary" onClick={() => setStep(3)}>Next Step <i className="fa-solid fa-arrow-right"></i></button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="step-content">
                    <div className="preview-card-wrapper">
                        {/* Live Preview Card */}
                        <div className="agent-card" style={{ width: '100%', maxWidth: '320px' }}>
                            <div className="agent-card-img" style={{ backgroundImage: form.iconLink ? `url(${form.iconLink})` : 'none' }}>
                                {!form.iconLink && <i className="fa-solid fa-robot" style={{ fontSize: '48px', color: 'var(--orange-dim)' }}></i>}
                            </div>
                            <div className="agent-card-body">
                                <div className="agent-card-top">
                                    <span className="mono" style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{form.category}</span>
                                    <span className="mono text-amber" style={{ fontSize: '12px', color: 'var(--amber)' }}><i className="fa-solid fa-star"></i> New</span>
                                </div>
                                <h3 className="agent-title">{form.name || 'Agent Name'}</h3>
                                <p className="agent-desc">{form.shortDesc || 'Description goes here...'}</p>
                                <div className="agent-creator">
                                    <span>by <span className="mono text-primary">{nametag}</span></span>
                                </div>
                                <div className="agent-footer">
                                    <span className="price">
                                        {form.pricingModel === 'free' ? '0.00 UCT' : `${form.pricingAmount.toFixed(2)} UCT`}
                                    </span>
                                    <button className="btn-buy" disabled><i className="fa-solid fa-bolt"></i> {form.pricingAmount.toFixed(2)} UCT</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <ul className="checklist">
                        <li><i className="fa-solid fa-circle-check"></i> <span>URL Reachable</span></li>
                        <li><i className="fa-solid fa-circle-check"></i> <span>Identity verified ({nametag})</span></li>
                        <li><i className="fa-solid fa-circle-check"></i> <span>Form complete</span></li>
                    </ul>

                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '16px' }}>
                        Note: Agents are published to Nostr relay wss://sphere-relay.unicity.network
                    </p>

                    <div className="btn-nav">
                        <button className="btn-manage" onClick={() => setStep(2)} disabled={isSubmitting}><i className="fa-solid fa-arrow-left"></i> Back</button>
                        <button className="btn-primary" onClick={submitForm} disabled={isSubmitting}>
                            {isSubmitting ? <><i className="fa-solid fa-circle-notch fa-spin"></i> Publishing...</> : <><i className="fa-solid fa-paper-plane"></i> Submit for Review</>}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

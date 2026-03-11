import { useParams, Link } from 'react-router-dom';
import { useNostrAgent } from '../hooks/useNostrAgents';
import { useWallet } from '../hooks/useWallet';
import { useState } from 'react';
import { ChevronLeft, Star, ExternalLink, ShieldCheck, Globe, Tag, Play, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AgentDetailPage() {
    const { agentId } = useParams();
    const { data: agent, isLoading, error } = useNostrAgent(agentId!);
    const { isConnected, connect, sendPayment } = useWallet();

    const [isProcessing, setIsProcessing] = useState(false);
    const [purchaseSuccess, setPurchaseSuccess] = useState(false);
    const [paymentError, setPaymentError] = useState<string | null>(null);

    const handlePurchase = async () => {
        if (!isConnected) {
            await connect();
            return;
        }

        setIsProcessing(true);
        setPaymentError(null);

        try {
            if (agent?.pricing.model !== 'free') {
                await sendPayment({
                    to: agent!.developerNametag,
                    amount: agent!.pricing.amount ?? 0,
                    memo: `purchase:${agent!.id}`,
                });
            }
            setPurchaseSuccess(true);
        } catch (err: any) {
            setPaymentError(err?.message ?? 'Payment failed');
        } finally {
            setIsProcessing(false);
        }
    };

    if (isLoading) return (
        <div className="flex flex-col items-center justify-center py-48 gap-6">
            <div className="w-16 h-16 border-4 border-orange border-t-transparent rounded-full animate-spin" />
            <p className="text-text-muted font-black uppercase tracking-[0.3em] text-xs">Decryption in Progress…</p>
        </div>
    );

    if (error || !agent) return (
        <div className="max-w-2xl mx-auto py-24 text-center glass rounded-[40px] border-none italic space-y-6">
            <h2 className="text-3xl font-black italic">Entry Not Found</h2>
            <p className="text-text-secondary">This agent could not be retrieved from the Unicity relay.</p>
            <Link to="/" className="btn-primary inline-block">Return to Explorer</Link>
        </div>
    );

    return (
        <div className="space-y-12 pb-24">
            <Link to="/" className="flex items-center gap-2 text-text-muted hover:text-orange transition-colors font-bold uppercase tracking-widest text-[10px]">
                <ChevronLeft className="w-4 h-4" /> Back to Marketplace
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                {/* Left Content */}
                <div className="lg:col-span-2 space-y-12">
                    <header className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                        <div className="w-32 h-32 rounded-[32px] bg-bg-card border-2 border-orange-border p-4 orange-glow">
                            <img src={agent.iconUrl} alt="" className="w-full h-full object-cover rounded-2xl" />
                        </div>
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <span className="badge badge-featured">Verified Protocol</span>
                                <span className="badge badge-new">{agent.category}</span>
                            </div>
                            <h1 className="text-5xl font-black italic tracking-tighter">{agent.name}</h1>
                            <div className="flex items-center gap-4 text-text-secondary font-medium">
                                <div className="flex items-center gap-1.5">
                                    <Star className="w-4 h-4 text-orange fill-orange" />
                                    <span className="text-orange font-bold">4.9</span>
                                    <span className="text-[10px] text-text-muted">(1.2k reviews)</span>
                                </div>
                                <div className="w-1 h-1 rounded-full bg-text-muted" />
                                <span className="text-xs font-mono">By {agent.developerNametag}</span>
                            </div>
                        </div>
                    </header>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="glass p-4 rounded-2xl border-none">
                            <div className="text-[9px] uppercase font-black text-text-muted mb-1">Status</div>
                            <div className="text-xs font-bold text-green flex items-center gap-1.5">
                                <ShieldCheck className="w-3 h-3" /> Operational
                            </div>
                        </div>
                        <div className="glass p-4 rounded-2xl border-none">
                            <div className="text-[9px] uppercase font-black text-text-muted mb-1">Network</div>
                            <div className="text-xs font-bold text-text-primary flex items-center gap-1.5">
                                <Globe className="w-3 h-3 text-blue" /> Unicity L3
                            </div>
                        </div>
                        <div className="glass p-4 rounded-2xl border-none">
                            <div className="text-[9px] uppercase font-black text-text-muted mb-1">Pricing</div>
                            <div className="text-xs font-bold text-orange flex items-center gap-1.5 uppercase">
                                {agent.pricing.model}
                            </div>
                        </div>
                        <div className="glass p-4 rounded-2xl border-none">
                            <div className="text-[9px] uppercase font-black text-text-muted mb-1">Installs</div>
                            <div className="text-xs font-bold text-text-primary">8.4k</div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-2xl font-black italic border-b border-orange-border pb-4">Overview</h3>
                        <p className="text-lg text-text-secondary leading-relaxed font-medium">
                            {agent.description}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-2xl font-black italic border-b border-orange-border pb-4">Screenshots</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {agent.screenshotUrls.map((url, i) => (
                                <img key={i} src={url} alt="" className="rounded-[24px] border border-orange-border w-full aspect-video object-cover" />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Sticky Payment Card */}
                <aside className="sticky top-28 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass p-8 rounded-[40px] border-none orange-glow space-y-8"
                    >
                        <div className="space-y-2">
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Subscription Model</div>
                            <div className="text-4xl font-black italic tracking-tighter">
                                {agent.pricing.model === 'free' ? (
                                    <span className="text-green">FREE</span>
                                ) : (
                                    <>{agent.pricing.amount} <span className="text-text-secondary text-sm not-italic uppercase font-mono">UCT</span></>
                                )}
                            </div>
                            <p className="text-xs text-text-muted font-medium">Transparent pricing. No hidden costs. Gasless deployment.</p>
                        </div>

                        <ul className="space-y-4">
                            {[
                                'Zero gas fees for execution',
                                'Full privacy with off-chain tokens',
                                'Instant launch in Sphere',
                                '24/7 autonomous monitoring'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm font-medium text-text-secondary">
                                    <CheckCircle2 className="w-4 h-4 text-orange" /> {item}
                                </li>
                            ))}
                        </ul>

                        <div className="pt-4 space-y-4">
                            {purchaseSuccess ? (
                                <button className="w-full py-4 rounded-2xl bg-green text-black font-black italic flex items-center justify-center gap-2 shadow-lg shadow-green/20">
                                    Launch Agent <Play className="w-4 h-4 fill-black" />
                                </button>
                            ) : (
                                <button
                                    disabled={isProcessing}
                                    onClick={handlePurchase}
                                    className="btn-primary w-full py-5 text-lg italic tracking-tight flex items-center justify-center gap-2"
                                >
                                    {isProcessing ? 'Authorizing…' : isConnected ? 'Purchase & Launch' : 'Connect to Purchase'}
                                    {!isProcessing && <ExternalLink className="w-4 h-4" />}
                                </button>
                            )}

                            {paymentError && (
                                <p className="text-center text-xs text-red font-bold">{paymentError}</p>
                            )}
                        </div>

                        <div className="text-center">
                            <div className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-widest mb-4">Secured by Unicity protocol</div>
                            <div className="flex justify-center gap-4 opacity-30">
                                <ShieldCheck className="w-6 h-6" />
                                <Globe className="w-6 h-6" />
                                <Tag className="w-6 h-6" />
                            </div>
                        </div>
                    </motion.div>
                </aside>
            </div>
        </div>
    );
}

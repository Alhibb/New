import { useWallet } from '../hooks/useWallet';
import { useNostrAgents } from '../hooks/useNostrAgents';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, TrendingUp, DollarSign, ExternalLink, Plus, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DeveloperDashboardPage() {
    const { nametag, balance } = useWallet();
    const { data: agents, isLoading } = useNostrAgents();

    const myAgents = agents?.filter(a => a.developerNametag === nametag) || [];

    const stats = [
        { label: 'Total Revenue', value: '4.2k', unit: 'UCT', icon: DollarSign, color: 'text-orange' },
        { label: 'Active Installs', value: '1,284', unit: '', icon: Users, color: 'text-blue' },
        { label: 'Performance', value: '+12%', unit: '', icon: TrendingUp, color: 'text-green' },
    ];

    return (
        <div className="space-y-12 pb-24">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-orange font-black uppercase tracking-[0.2em] text-[10px]">
                        <LayoutDashboard className="w-4 h-4" /> Command Center
                    </div>
                    <h1 className="text-5xl font-black italic tracking-tighter">HELLO, <span className="gradient-text uppercase">{nametag.replace('@', '')}.</span></h1>
                    <p className="text-text-secondary font-medium italic">Manage your intelligence assets and monitor protocol earnings.</p>
                </div>
                <Link to="/developer/submit" className="btn-primary flex items-center gap-2 py-4 px-8 italic">
                    <Plus className="w-5 h-5" /> Ship New Agent
                </Link>
            </header>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((s, i) => (
                    <div key={i} className="glass p-8 rounded-[32px] border-none orange-glow relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                            <s.icon className="w-16 h-16" />
                        </div>
                        <div className="relative z-10 space-y-4">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-text-muted">{s.label}</h4>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-black italic tracking-tighter">{s.value}</span>
                                <span className="text-sm font-mono font-bold text-text-muted">{s.unit}</span>
                                <span className={`text-xs ml-auto font-black italic ${s.color}`}>{s.label === 'Performance' ? s.value : ''}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Agent List */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between border-b border-orange-border pb-4">
                        <h3 className="text-2xl font-black italic">Live Deployments</h3>
                        <span className="text-xs font-mono font-bold text-text-muted">{myAgents.length} Agents</span>
                    </div>

                    {isLoading ? (
                        <div className="p-12 text-center text-text-muted uppercase tracking-widest font-black text-xs">Querying Relay…</div>
                    ) : myAgents.length > 0 ? (
                        <div className="space-y-4">
                            {myAgents.map(agent => (
                                <div key={agent.id} className="glass p-6 rounded-[24px] border-none flex items-center justify-between group hover:bg-white/[0.08] transition-all">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 rounded-2xl bg-bg-root border border-orange-border p-2">
                                            <img src={agent.iconUrl} alt="" className="w-full h-full object-cover rounded-lg" />
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-lg font-black italic tracking-tight">{agent.name}</h4>
                                            <div className="flex items-center gap-3">
                                                <span className="text-[10px] font-mono font-bold text-orange px-2 py-0.5 rounded-full bg-orange/10 uppercase">{agent.pricing.model}</span>
                                                <span className="text-xs text-text-muted font-medium flex items-center gap-1">
                                                    <Users className="w-3 h-3" /> 124 users
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-text-muted hover:text-orange transition-colors">
                                            <Settings className="w-5 h-5" />
                                        </button>
                                        <Link to={`/agent/${agent.id}`} className="p-3 rounded-xl bg-orange/10 text-orange hover:bg-orange/20 transition-colors">
                                            <ExternalLink className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-24 text-center glass rounded-[40px] border-none border-dashed border-2 border-orange-border">
                            <p className="text-text-muted italic text-xl font-black mb-8">No intelligence deployed yet.</p>
                            <Link to="/developer/submit" className="btn-primary">Initialize First Deployment</Link>
                        </div>
                    )}
                </div>

                {/* Sidebar - Protocol Activity */}
                <div className="space-y-8">
                    <h3 className="text-2xl font-black italic border-b border-orange-border pb-4">Recent Events</h3>
                    <div className="space-y-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex gap-4">
                                <div className="w-1 h-auto rounded-full bg-orange/20" />
                                <div className="space-y-1">
                                    <p className="text-sm font-bold text-text-primary">New Purchase: AlphaBot</p>
                                    <p className="text-xs text-text-muted font-mono leading-relaxed">0.8 UCT deposited via SF-02X-99</p>
                                    <p className="text-[9px] text-text-muted uppercase font-black">2 mins ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

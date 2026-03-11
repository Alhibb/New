import { AgentListing } from '../../types/Agent';
import { Star, Download, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface AgentCardProps {
    agent: AgentListing;
}

export default function AgentCard({ agent }: AgentCardProps) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="glass rounded-card overflow-hidden flex flex-col h-full group transition-all"
        >
            <div className="relative aspect-video bg-bg-tertiary overflow-hidden">
                {agent.screenshotUrls[0] ? (
                    <img
                        src={agent.screenshotUrls[0]}
                        alt={agent.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-secondary/20">
                        No Preview
                    </div>
                )}
                <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${agent.pricing.model === 'free' ? 'bg-accent-success/20 text-accent-success border border-accent-success/30' : 'bg-accent-primary/20 text-accent-primary border border-accent-primary/30'
                        }`}>
                        {agent.pricing.model === 'free' ? 'Free' : `${agent.pricing.amount} U`}
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                    <img src={agent.iconUrl} alt="" className="w-10 h-10 rounded-lg bg-bg-tertiary" />
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg truncate group-hover:text-accent-primary transition-colors">
                            {agent.name}
                        </h3>
                        <p className="text-xs text-text-secondary truncate">by {agent.developer.displayName || 'Anonymous'}</p>
                    </div>
                </div>

                <p className="text-sm text-text-secondary line-clamp-2 mb-4 flex-1">
                    {agent.shortDescription}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <div className="flex items-center gap-4 text-xs text-text-secondary">
                        <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                            <span>{agent.stats.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Download className="w-3.5 h-3.5" />
                            <span>{agent.stats.installs}</span>
                        </div>
                    </div>

                    <Link
                        to={`/agent/${agent.id}`}
                        className="p-2 rounded-button bg-bg-tertiary hover:bg-accent-primary group-hover:bg-accent-primary transition-all text-text-primary"
                    >
                        <ExternalLink className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}

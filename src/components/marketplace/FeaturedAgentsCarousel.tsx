import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AgentListing } from '../../types/Agent';
import { ChevronLeft, ChevronRight, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
    agents: AgentListing[];
}

export default function FeaturedAgentsCarousel({ agents }: Props) {
    const [index, setIndex] = useState(0);
    const featured = agents.slice(0, 3); // For demo, just take first 3 and treat as featured

    useEffect(() => {
        if (featured.length <= 1) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % featured.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [featured.length]);

    if (featured.length === 0) return null;

    const current = featured[index];

    return (
        <div className="relative h-[480px] rounded-[48px] overflow-hidden bg-bg-card border border-orange-border group orange-glow">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex flex-col md:flex-row items-center p-10 md:p-16 gap-12"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-orange/15 via-transparent to-amber/5 pointer-events-none" />

                    <div className="relative z-10 flex-1 space-y-8">
                        <div className="flex items-center gap-3">
                            <span className="px-4 py-1.5 rounded-full bg-orange text-black text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-orange/20">
                                PROTOCOL SELECTION
                            </span>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber">
                                <Star className="w-4 h-4 fill-amber" /> 4.9 Rating
                            </div>
                        </div>

                        <h2 className="text-6xl md:text-7xl font-black tracking-tighter italic leading-[0.9] uppercase">
                            {current.name}
                        </h2>

                        <p className="text-xl text-text-secondary font-medium max-w-xl leading-relaxed italic opacity-80">
                            "{current.shortDescription}"
                        </p>

                        <div className="flex items-center gap-6 pt-6">
                            <Link
                                to={`/agent/${current.id}`}
                                className="px-10 py-5 rounded-2xl bg-orange text-black font-black text-xl italic flex items-center gap-3 hover:bg-orange-hover transition-all shadow-2xl shadow-orange/30 active:scale-95 group/btn"
                            >
                                Deploy Now <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase font-black text-text-muted">Network Fee</span>
                                <span className="text-sm font-mono font-bold text-text-primary">
                                    {current.pricing.model === 'free' ? '0.0 UCT' : `${current.pricing.amount} UCT`}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 w-full md:w-2/5 aspect-square max-w-[360px]">
                        <motion.div
                            initial={{ scale: 0.8, rotate: -8 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="w-full h-full glass rounded-[48px] p-8 shadow-2xl relative overflow-hidden flex items-center justify-center border-orange-border"
                        >
                            <img src={current.iconUrl} alt="" className="w-full h-full object-cover rounded-3xl" />
                            <div className="absolute inset-0 bg-gradient-to-t from-bg-root/60 to-transparent pointer-events-none" />
                        </motion.div>

                        {/* Decorative elements */}
                        <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange/20 blur-[100px] rounded-full" />
                        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-amber/15 blur-[100px] rounded-full" />
                    </div>
                </motion.div>
            </AnimatePresence>

            {featured.length > 1 && (
                <>
                    <button
                        onClick={() => setIndex((prev) => (prev - 1 + featured.length) % featured.length)}
                        className="absolute left-8 top-1/2 -translate-y-1/2 p-4 rounded-full glass bg-white/5 hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all z-20 border-none"
                    >
                        <ChevronLeft className="w-6 h-6 text-orange" />
                    </button>
                    <button
                        onClick={() => setIndex((prev) => (prev + 1) % featured.length)}
                        className="absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-full glass bg-white/5 hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all z-20 border-none"
                    >
                        <ChevronRight className="w-6 h-6 text-orange" />
                    </button>

                    <div className="absolute bottom-12 left-16 flex gap-3 z-20">
                        {featured.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setIndex(i)}
                                className={`h-1.5 transition-all rounded-full ${i === index ? 'w-12 bg-orange' : 'w-4 bg-white/20'}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

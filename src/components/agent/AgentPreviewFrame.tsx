interface AgentPreviewFrameProps {
    agentUrl: string;
    agentName: string;
}

export default function AgentPreviewFrame({ agentUrl, agentName }: AgentPreviewFrameProps) {
    return (
        <div className="relative glass rounded-card overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-10 bg-bg-tertiary/50 flex items-center px-4 gap-2 border-b border-border-accent">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="flex-1 text-center">
                    <span className="text-[10px] text-text-secondary font-mono tracking-tight">{agentUrl}</span>
                </div>
            </div>
            <div className="pt-10 h-[600px] bg-white">
                <iframe
                    src={agentUrl}
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    allow="clipboard-read; clipboard-write"
                    className="w-full h-full border-none"
                    title={`Preview: ${agentName}`}
                />
                <div className="absolute inset-0 pointer-events-none border-[1px] border-border-accent rounded-card" />

                {/* Purchase Overlay (Optional logic can be added later) */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full border-accent-primary/30 flex items-center gap-2 pointer-events-auto">
                    <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
                    <span className="text-sm font-bold">Sandboxed Preview Mode</span>
                </div>
            </div>
        </div>
    );
}

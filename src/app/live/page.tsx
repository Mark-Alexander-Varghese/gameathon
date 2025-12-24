import Leaderboard from '@/components/Leaderboard';

export default function LivePage() {
    return (
        <div className="min-h-screen bg-black overflow-hidden flex flex-col p-8">
            <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
                <div>
                    <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-magenta animate-pulse">
                        LEADERBOARD
                    </h1>
                    <p className="text-electric-green font-mono tracking-[1em] text-sm mt-2 uppercase">Live Feed // Uplink Established</p>
                </div>
                <div className="text-right hidden md:block">
                    <div className="text-xs font-mono text-white/50 mb-1">EVENT STATUS</div>
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <span className="text-red-500 font-bold tracking-widest uppercase">Live</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 relative">
                <Leaderboard />
            </main>
        </div>
    );
}

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Crown, Medal } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

interface Player {
    id: string;
    display_name: string;
    gamer_tag: string;
    total_score: number;
}

export default function Leaderboard() {
    const [players, setPlayers] = useState<Player[]>([]);

    useEffect(() => {
        fetchLeaderboard();

        // Subscribe to changes
        const channel = supabase
            .channel('realtime_leaderboard')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'scores' },
                () => {
                    fetchLeaderboard();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchLeaderboard = async () => {
        // 1. Fetch all users
        const { data: users, error: userError } = await supabase
            .from('users')
            .select('id, display_name, gamer_tag');

        if (userError || !users) return;

        // 2. Fetch all scores
        const { data: scores, error: scoreError } = await supabase
            .from('scores')
            .select('user_id, points');

        if (scoreError || !scores) return;

        // 3. Aggregate scores
        const scoreMap = new Map<string, number>();
        scores.forEach((s) => {
            scoreMap.set(s.user_id, (scoreMap.get(s.user_id) || 0) + s.points);
        });

        // 4. Combine and sort
        const leaderboardData: Player[] = users.map((u) => ({
            ...u,
            total_score: scoreMap.get(u.id) || 0,
        }))
            .sort((a, b) => b.total_score - a.total_score);

        setPlayers(leaderboardData);
    };

    const topThree = players.slice(0, 3);
    const rest = players.slice(3);

    return (
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-12">
            {/* PODIUM */}
            <div className="flex justify-center items-end gap-4 md:gap-12 min-h-[300px]">
                {/* 2nd Place */}
                {topThree[1] && (
                    <motion.div
                        layoutId={topThree[1].id}
                        className="flex flex-col items-center"
                    >
                        <div className="glass-card w-32 md:w-48 p-4 flex flex-col items-center mb-4 border-neon-cyan/50 relative">
                            <div className="absolute -top-6 text-neon-cyan drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]">
                                <Medal size={48} />
                            </div>
                            <div className="mt-8 text-center">
                                <h3 className="text-white font-bold truncate w-full">{topThree[1].display_name}</h3>
                                <p className="text-xs text-neon-cyan font-mono">{topThree[1].gamer_tag}</p>
                            </div>
                        </div>
                        <div className="w-32 md:w-48 h-32 bg-gradient-to-t from-neon-cyan/20 to-neon-cyan/5 border-t border-neon-cyan/50 backdrop-blur-md flex items-center justify-center">
                            <span className="text-4xl font-mono font-bold text-white shadow-black drop-shadow-lg">{topThree[1].total_score}</span>
                        </div>
                    </motion.div>
                )}

                {/* 1st Place */}
                {topThree[0] && (
                    <motion.div
                        layoutId={topThree[0].id}
                        className="flex flex-col items-center z-10"
                    >
                        <div className="glass-card w-40 md:w-56 p-6 flex flex-col items-center mb-4 border-electric-green relative shadow-[0_0_30px_rgba(10,255,0,0.3)]">
                            <div className="absolute -top-8 text-electric-green drop-shadow-[0_0_15px_rgba(10,255,0,0.8)]">
                                <Crown size={64} />
                            </div>
                            <div className="mt-8 text-center">
                                <h3 className="text-white text-xl font-bold truncate w-full">{topThree[0].display_name}</h3>
                                <p className="text-sm text-electric-green font-mono">{topThree[0].gamer_tag}</p>
                            </div>
                        </div>
                        <div className="w-40 md:w-56 h-48 bg-gradient-to-t from-electric-green/30 to-electric-green/5 border-t border-electric-green backdrop-blur-md flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-electric-green/20 animate-pulse" />
                            <span className="text-5xl font-mono font-bold text-white shadow-black drop-shadow-xl relative z-10">{topThree[0].total_score}</span>
                        </div>
                    </motion.div>
                )}

                {/* 3rd Place */}
                {topThree[2] && (
                    <motion.div
                        layoutId={topThree[2].id}
                        className="flex flex-col items-center"
                    >
                        <div className="glass-card w-32 md:w-48 p-4 flex flex-col items-center mb-4 border-magenta/50 relative">
                            <div className="absolute -top-6 text-magenta drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">
                                <Trophy size={48} />
                            </div>
                            <div className="mt-8 text-center">
                                <h3 className="text-white font-bold truncate w-full">{topThree[2].display_name}</h3>
                                <p className="text-xs text-magenta font-mono">{topThree[2].gamer_tag}</p>
                            </div>
                        </div>
                        <div className="w-32 md:w-48 h-24 bg-gradient-to-t from-magenta/20 to-magenta/5 border-t border-magenta/50 backdrop-blur-md flex items-center justify-center">
                            <span className="text-3xl font-mono font-bold text-white shadow-black drop-shadow-lg">{topThree[2].total_score}</span>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* LIST */}
            <div className="flex-1 overflow-hidden relative">
                <div className="absolute inset-0 mask-image-gradient pointer-events-none z-10" />
                <motion.div layout className="flex flex-col gap-4 pb-20">
                    <AnimatePresence>
                        {rest.map((player, index) => (
                            <motion.div
                                layout
                                key={player.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="glass-card p-4 flex items-center justify-between mx-4 md:mx-20 border-l-4 border-l-white/20 hover:border-l-neon-cyan transition-colors"
                            >
                                <div className="flex items-center gap-6">
                                    <span className="text-2xl font-mono text-white/50 w-12">{index + 4}</span>
                                    <div>
                                        <div className="text-lg font-bold text-white">{player.display_name}</div>
                                        <div className="text-xs text-neon-cyan font-mono">{player.gamer_tag}</div>
                                    </div>
                                </div>
                                <div className="text-2xl font-mono text-electric-green">{player.total_score}</div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}

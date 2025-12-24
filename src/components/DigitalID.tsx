'use client';

import { motion } from 'framer-motion';
import QRCode from 'react-qr-code';
import { User } from 'lucide-react';

interface DigitalIDProps {
    displayName: string;
    gamerTag: string;
    score: number;
    userId: string;
}

export default function DigitalID({ displayName, gamerTag, score, userId }: DigitalIDProps) {
    return (
        <div className="perspective-1000 w-full max-w-sm">
            <motion.div
                initial={{ rotateY: 180, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
                className="relative transform-style-3d"
            >
                <div className="glass-card p-6 border-2 border-neon-cyan/30 relative overflow-hidden group hover:border-neon-cyan transition-colors duration-500">
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-magenta opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />

                    <div className="relative z-10 flex flex-col items-center space-y-6">
                        {/* Header */}
                        <div className="w-full flex justify-between items-end border-b border-white/10 pb-4">
                            <div className="flex flex-col">
                                <span className="text-xs text-electric-green font-mono uppercase tracking-[0.2em] mb-1">Pass Status</span>
                                <span className="text-white font-bold tracking-wider">ACTIVE</span>
                            </div>
                            <div className="text-right">
                                <div className="text-xs text-magenta font-mono uppercase tracking-wider mb-1">Score</div>
                                <div className="text-2xl font-mono text-neon-cyan glow-text-cyan">{score.toLocaleString()}</div>
                            </div>
                        </div>

                        {/* QR Code */}
                        <div className="p-4 bg-white rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            <QRCode
                                value={JSON.stringify({ id: userId, tag: gamerTag })}
                                size={180}
                                level="H"
                                fgColor="#000000"
                                bgColor="#FFFFFF"
                            />
                        </div>

                        {/* User Info */}
                        <div className="w-full text-center space-y-2">
                            <h2 className="text-2xl font-bold text-white tracking-widest uppercase">{displayName}</h2>
                            <div className="inline-block px-3 py-1 bg-white/5 rounded border border-white/10">
                                <span className="font-mono text-neon-cyan text-sm tracking-widest">{gamerTag}</span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="w-full pt-4 border-t border-white/10 flex justify-between items-center text-[10px] text-gray-500 font-mono uppercase">
                            <span>ID: {userId.slice(0, 8)}...</span>
                            <span className="animate-pulse text-electric-green">● Connected</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

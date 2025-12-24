'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

interface ScoreModalProps {
    isOpen: boolean;
    onClose: () => void;
    userId: string;
    gamerTag: string;
}

export default function ScoreModal({ isOpen, onClose, userId, gamerTag }: ScoreModalProps) {
    const [score, setScore] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleNumberClick = (num: string) => {
        if (score.length < 5) {
            setScore(prev => prev + num);
        }
    };

    const handleBackspace = () => {
        setScore(prev => prev.slice(0, -1));
    };

    const handleSubmit = async () => {
        if (!score || submitting) return;

        setSubmitting(true);
        const points = parseInt(score);

        try {
            const { error } = await supabase
                .from('scores')
                .insert([{ user_id: userId, points }]);

            if (error) throw error;

            onClose();
            setScore('');
        } catch (err) {
            console.error('Error submitting score:', err);
            alert('Failed to submit score');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="glass-card w-full max-w-sm p-6 relative z-10"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>

                        <h2 className="text-xl font-mono text-neon-cyan mb-2 tracking-wider">
                            UPDATE SCORE
                        </h2>
                        <p className="text-white/60 mb-6 font-mono text-sm">
                            Target: <span className="text-white">{gamerTag}</span>
                        </p>

                        {/* Score Display */}
                        <div className="bg-black/50 border border-white/10 rounded p-4 mb-6 text-right">
                            <span className="text-4xl font-mono text-electric-green tracking-widest glow-text-cyan">
                                {score || '0'}
                            </span>
                        </div>

                        {/* Numpad */}
                        <div className="grid grid-cols-3 gap-3 mb-6">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                <button
                                    key={num}
                                    onClick={() => handleNumberClick(num.toString())}
                                    className="bg-white/5 hover:bg-neon-cyan/20 border border-white/10 hover:border-neon-cyan rounded p-4 text-xl font-mono text-white transition-all active:scale-95"
                                >
                                    {num}
                                </button>
                            ))}
                            <button
                                onClick={() => handleNumberClick('0')}
                                className="col-span-2 bg-white/5 hover:bg-neon-cyan/20 border border-white/10 hover:border-neon-cyan rounded p-4 text-xl font-mono text-white transition-all active:scale-95"
                            >
                                0
                            </button>
                            <button
                                onClick={handleBackspace}
                                className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500 rounded p-4 text-xl font-mono text-red-500 transition-all active:scale-95 flex items-center justify-center"
                            >
                                ←
                            </button>
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={submitting || !score}
                            className="w-full bg-electric-green/10 border border-electric-green text-electric-green font-mono py-4 rounded hover:bg-electric-green hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {submitting ? (
                                'PROCESSING...'
                            ) : (
                                <>
                                    <Check size={20} /> CONFIRM ENTRY
                                </>
                            )}
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

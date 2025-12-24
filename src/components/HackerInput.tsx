'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Terminal, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

interface HackerInputProps {
    onComplete: (userId: string, name: string, gamerTag: string) => void;
}

export default function HackerInput({ onComplete }: HackerInputProps) {
    const [name, setName] = useState('');
    const [gamerTag, setGamerTag] = useState('');
    const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
    const [glitch, setGlitch] = useState(false);

    // Generate a random gamer tag suffix
    const generateGamerTag = (baseName: string) => {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        return `${baseName.replace(/\s+/g, '')}#${randomNum}`;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;

        setStatus('processing');
        setGlitch(true);

        // Simulate system processing
        await new Promise(resolve => setTimeout(resolve, 1500));

        const generatedTag = generateGamerTag(name);

        try {
            const { data, error } = await supabase
                .from('users')
                .insert([{ display_name: name, gamer_tag: generatedTag }])
                .select()
                .single();

            if (error) throw error;

            setStatus('success');
            setTimeout(() => {
                onComplete(data.id, data.display_name, data.gamer_tag);
            }, 1000);

        } catch (err) {
            console.error('Error creating user:', err);
            setStatus('idle');
            setGlitch(false);
        }
    };

    return (
        <div className="w-full max-w-md p-1 relative">
            <AnimatePresence>
                {glitch && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0, 1, 0], x: [-5, 5, -5, 5, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 bg-neon-cyan/20 z-0 pointer-events-none mix-blend-overlay"
                    />
                )}
            </AnimatePresence>

            <div className="glass-card p-8 relative z-10 overflow-hidden">
                {/* Decorative Grid Background */}
                <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

                <div className="relative z-20">
                    <div className="flex items-center gap-2 mb-6 text-neon-cyan">
                        <Terminal size={24} />
                        <span className="font-mono text-xl tracking-wider">TERMINAL ACCESS</span>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="block text-sm font-mono text-gray-400 uppercase tracking-widest">
                                Identity String
                            </label>
                            <div className="relative group">
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-black/50 border border-white/20 rounded p-4 font-mono text-lg text-white outline-none focus:border-neon-cyan transition-colors"
                                    placeholder="ENTER DISPLAY NAME"
                                    autoComplete="off"
                                    disabled={status !== 'idle'}
                                />
                                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon-cyan group-focus-within:w-full transition-all duration-300" />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02, boxShadow: '0 0 15px rgba(0, 243, 255, 0.5)' }}
                            whileTap={{ scale: 0.98 }}
                            disabled={status !== 'idle'}
                            className="w-full bg-neon-cyan/10 border border-neon-cyan/50 text-neon-cyan font-mono py-4 px-6 rounded flex items-center justify-between group hover:bg-neon-cyan hover:text-black transition-all duration-300"
                        >
                            <span className="uppercase tracking-widest">
                                {status === 'processing' ? 'INITIALIZING...' : status === 'success' ? 'ACCESS GRANTED' : 'INITIATE UPLINK'}
                            </span>
                            {status === 'processing' ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                >
                                    <Zap size={20} className="fill-current" />
                                </motion.div>
                            ) : (
                                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            )}
                        </motion.button>
                    </form>
                </div>
            </div>
        </div>
    );
}

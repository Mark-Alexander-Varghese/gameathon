'use client';

import { useState } from 'react';
import QRScanner from '@/components/QRScanner';
import ScoreModal from '@/components/ScoreModal';
import { Lock } from 'lucide-react';

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [scannerData, setScannerData] = useState<{ id: string; tag: string } | null>(null);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple hardcoded check for demo purposes
        if (password === 'admin2077') {
            setIsAuthenticated(true);
        } else {
            alert('ACCESS DENIED');
            setPassword('');
        }
    };

    const handleScan = (decodedText: string) => {
        try {
            const data = JSON.parse(decodedText);
            if (data.id && data.tag) {
                setScannerData({ id: data.id, tag: data.tag });
            }
        } catch (e) {
            console.error('Invalid QR Data');
        }
    };

    // Manual Entry State
    const [showManual, setShowManual] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [manualLoading, setManualLoading] = useState(false);

    const handleManualSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setManualLoading(true);

        try {
            // Search by gamer_tag or display_name
            const { data, error } = await import('@/lib/supabaseClient').then(mod =>
                mod.supabase.from('users')
                    .select('id, gamer_tag, display_name')
                    .or(`gamer_tag.ilike.%${searchTerm}%,display_name.ilike.%${searchTerm}%`)
                    .limit(1)
                    .single()
            );

            if (data) {
                setScannerData({ id: data.id, tag: data.gamer_tag });
                setSearchTerm('');
                setShowManual(false);
            } else {
                alert('USER NOT FOUND');
            }
        } catch (err) {
            console.error(err);
            alert('SEARCH FAILED');
        } finally {
            setManualLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-4 flex flex-col items-center pt-20">
            <h1 className="text-3xl font-mono text-white mb-8 tracking-widest glow-text-cyan">
                SCORE SCANNER
            </h1>

            {showManual ? (
                <div className="w-full max-w-md glass-card p-6">
                    <h2 className="text-neon-cyan font-mono mb-4 text-center">MANUAL OVERRIDE</h2>
                    <form onSubmit={handleManualSubmit} className="space-y-4">
                        <input
                            type="text"
                            placeholder="ENTER GAMER TAG OR NAME"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-black/50 border border-white/20 p-3 text-white font-mono rounded focus:border-neon-cyan outline-none"
                        />
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setShowManual(false)}
                                className="flex-1 bg-red-500/20 text-red-500 border border-red-500/50 py-2 rounded font-mono hover:bg-red-500 hover:text-white transition-colors"
                            >
                                CANCEL
                            </button>
                            <button
                                type="submit"
                                disabled={manualLoading}
                                className="flex-1 bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 py-2 rounded font-mono hover:bg-neon-cyan hover:text-black transition-colors"
                            >
                                {manualLoading ? 'SEARCHING...' : 'LOCATE'}
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <>
                    <QRScanner onScan={handleScan} />
                    <button
                        onClick={() => setShowManual(true)}
                        className="mt-8 text-sm text-gray-500 font-mono hover:text-neon-cyan underline underline-offset-4 decoration-dashed"
                    >
                        // ACTIVATE MANUAL ENTRY
                    </button>
                </>
            )}

            {scannerData && (
                <ScoreModal
                    isOpen={!!scannerData}
                    onClose={() => setScannerData(null)}
                    userId={scannerData.id}
                    gamerTag={scannerData.tag}
                />
            )}
        </div>
    );
}

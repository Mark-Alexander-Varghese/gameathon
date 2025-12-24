'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { motion } from 'framer-motion';

interface QRScannerProps {
    onScan: (decodedText: string) => void;
}

export default function QRScanner({ onScan }: QRScannerProps) {
    const [scannerReady, setScannerReady] = useState(false);

    useEffect(() => {
        // Small delay to ensure DOM is ready
        const timer = setTimeout(() => {
            setScannerReady(true);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!scannerReady) return;

        const scanner = new Html5QrcodeScanner(
            "reader",
            {
                fps: 10,
                qrbox: { width: 250, height: 250 },
                aspectRatio: 1.0,
            },
      /* verbose= */ false
        );

        scanner.render(
            (decodedText) => {
                scanner.clear();
                onScan(decodedText);
            },
            (error) => {
                // console.warn(error); // Ignore scan errors as they happen frequently when no QR is in view
            }
        );

        return () => {
            scanner.clear().catch(err => console.error("Failed to clear scanner", err));
        };
    }, [scannerReady, onScan]);

    return (
        <div className="w-full max-w-md mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-4 overflow-hidden relative"
            >
                {/* Custom styled container for the scanner library */}
                <div id="reader" className="w-full rounded-lg overflow-hidden [&_video]:rounded-lg [&_div]:!hidden" />

                {/* Custom Overlay since we hid the library's default UI */}
                <div className="absolute inset-0 pointer-events-none border-2 border-neon-cyan/30 rounded-xl">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-neon-cyan rounded-tl-xl" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-neon-cyan rounded-tr-xl" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-neon-cyan rounded-bl-xl" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-neon-cyan rounded-br-xl" />
                </div>

                {/* Scanning Line Animation */}
                <motion.div
                    className="absolute left-4 right-4 h-[2px] bg-electric-green shadow-[0_0_10px_#0aff00]"
                    animate={{ top: ['10%', '90%', '10%'] }}
                    transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
                />

                <p className="text-center text-neon-cyan font-mono mt-4 tracking-widest text-sm animate-pulse">
                    SCANNING FOR TARGET...
                </p>
            </motion.div>
        </div>
    );
}

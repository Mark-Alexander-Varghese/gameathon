'use client';

import { useEffect, useState } from 'react';
import HackerInput from '@/components/HackerInput';
import DigitalID from '@/components/DigitalID';
import { supabase } from '@/lib/supabaseClient';

export default function Home() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<{ displayName: string; gamerTag: string; score: number } | null>(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    setLoading(true);
    const storedId = localStorage.getItem('cyberpunk_gameathon_uid');

    if (storedId) {
      // Fetch user data
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', storedId)
        .single();

      if (user && !userError) {
        // Fetch score (sum of all scores for this user)
        const { data: scores, error: scoreError } = await supabase
          .from('scores')
          .select('points')
          .eq('user_id', storedId);

        const totalScore = scores?.reduce((acc: number, curr: { points: number }) => acc + curr.points, 0) || 0;

        setUserId(storedId);
        setUserData({
          displayName: user.display_name,
          gamerTag: user.gamer_tag,
          score: totalScore
        });
      } else {
        localStorage.removeItem('cyberpunk_gameathon_uid');
      }
    }
    setLoading(false);
  };

  const handleRegistrationComplete = (newId: string, name: string, tag: string) => {
    localStorage.setItem('cyberpunk_gameathon_uid', newId);
    setUserId(newId);
    setUserData({
      displayName: name,
      gamerTag: tag,
      score: 0
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-neon-cyan font-mono tracking-widest animate-pulse">
        INITIALIZING SYSTEM...
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="z-10 w-full max-w-lg flex flex-col items-center gap-8">
        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-magenta drop-shadow-[0_0_10px_rgba(0,243,255,0.5)] text-center font-mono">
          GAMEATHON
          <span className="block text-sm md:text-lg text-electric-green mt-2 tracking-[0.5em] glow-text-cyan">
            2077 EDITION
          </span>
        </h1>

        {userId && userData ? (
          <DigitalID
            userId={userId}
            displayName={userData.displayName}
            gamerTag={userData.gamerTag}
            score={userData.score}
          />
        ) : (
          <HackerInput onComplete={handleRegistrationComplete} />
        )}
      </div>
    </div>
  );
}

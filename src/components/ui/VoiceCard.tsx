"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { VoiceProfile } from "@/lib/types";
import {
  playVoiceSample,
  stopVoiceSample,
  subscribeVoiceStop,
} from "@/lib/voicePlayer";
import { VoiceWaveform } from "./VoiceWaveform";

interface VoiceCardProps {
  voice: VoiceProfile;
  description: string;
  playLabel: string;
  playingLabel: string;
}

export function VoiceCard({
  voice,
  description,
  playLabel,
  playingLabel,
}: VoiceCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return subscribeVoiceStop(voice.id, () => setIsPlaying(false));
  }, [voice.id]);

  useEffect(() => {
    return () => stopVoiceSample(voice.id);
  }, [voice.id]);

  const handleToggle = async () => {
    if (isPlaying) {
      stopVoiceSample(voice.id);
      setIsPlaying(false);
      return;
    }

    const started = await playVoiceSample(voice.id, voice.audioSrc);
    setIsPlaying(started);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-2xl p-6 flex flex-col items-center text-center group hover:border-premium-gold/20 transition-all duration-500"
    >
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wider uppercase bg-premium-gold/10 text-premium-gold border border-premium-gold/20 mb-4">
        {voice.languageLabel}
      </span>

      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center text-lg font-medium text-soft-white mb-4 bg-gradient-to-br ${voice.avatarGradient} shadow-lg`}
      >
        {voice.initials}
      </div>

      <h3 className="text-lg font-medium text-soft-white mb-1">{voice.name}</h3>
      <p className="text-sm text-soft-white/50 mb-5">{description}</p>

      <VoiceWaveform isPlaying={isPlaying} className="mb-5" />

      <button
        type="button"
        onClick={handleToggle}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-soft-white/10 hover:border-premium-gold/30 hover:bg-premium-gold/5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
        aria-label={
          isPlaying
            ? `${playingLabel} ${voice.name}`
            : `${playLabel} ${voice.name}`
        }
        aria-pressed={isPlaying}
      >
        {isPlaying ? (
          <>
            <Pause className="h-3.5 w-3.5" />
            {playingLabel}
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5" />
            {playLabel}
          </>
        )}
      </button>
    </motion.div>
  );
}

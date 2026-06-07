"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ConversationExample } from "@/lib/types";

interface ChatConversationProps {
  example: ConversationExample;
  index: number;
  youLabel: string;
  assistantLabel: string;
}

function TypingIndicator() {
  return (
    <div className="flex gap-1 px-4 py-3" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full bg-soft-white/40"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-4 bg-premium-gold ml-0.5 align-middle"
        />
      )}
    </span>
  );
}

export function ChatConversation({
  example,
  index,
  youLabel,
  assistantLabel,
}: ChatConversationProps) {
  const [phase, setPhase] = useState<"user" | "typing" | "assistant">("user");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.5 }
    );
    const el = document.getElementById(`chat-${example.id}`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [example.id]);

  useEffect(() => {
    if (!visible) return;
    const t1 = setTimeout(() => setPhase("typing"), 800 + index * 200);
    const t2 = setTimeout(() => setPhase("assistant"), 2200 + index * 200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible, index]);

  const langBadge =
    example.language === "vi"
      ? "🇻🇳 VI"
      : example.language === "en"
        ? "🇬🇧 EN"
        : "🌐 Bilingual";

  return (
    <motion.div
      id={`chat-${example.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass rounded-2xl p-6 space-y-4"
    >
      <div className="flex justify-end">
        <span className="text-[10px] text-soft-white/30 uppercase tracking-wider mr-2 self-end mb-2">
          {langBadge}
        </span>
      </div>

      {/* User message */}
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-premium-gold/15 border border-premium-gold/20 px-4 py-3">
          <p className="text-xs text-premium-gold/70 mb-1 font-medium">{youLabel}</p>
          <p className="text-sm sm:text-base text-soft-white">{example.userMessage}</p>
        </div>
      </div>

      {/* Assistant response */}
      <div className="flex justify-start">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-charcoal/80 border border-soft-white/10 px-4 py-3 min-h-[60px]">
          <p className="text-xs text-soft-white/40 mb-1 font-medium">{assistantLabel}</p>
          {phase === "typing" ? (
            <TypingIndicator />
          ) : phase === "assistant" ? (
            <p className="text-sm sm:text-base text-soft-white/90">
              <TypewriterText key={example.assistantMessage} text={example.assistantMessage} />
            </p>
          ) : (
            <div className="h-5" />
          )}
        </div>
      </div>
    </motion.div>
  );
}

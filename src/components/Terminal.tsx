"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const terminalLines = [
  { text: "📊 🟢 CPU   9.6% | 🟢 内存  50.2% | 🟡 磁盘  80.3%", color: "text-green-400" },
  { text: "🔔 端口 3001 → 延迟 1.2ms ✅", color: "text-green-400" },
  { text: "🔔 端口 3306 → 延迟 3.8ms ✅", color: "text-green-400" },
  { text: "⚠️  端口 6379 → 连接超时 ❌", color: "text-red-400" },
  { text: "📤 飞书告警卡片已推送 → 群: 运维告警", color: "text-blue-400" },
  { text: "🤖 MAC 协作启动 → 团队: 3 人 | 轮次: 3/5", color: "text-purple-400" },
];

export default function Terminal() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [currentChar, setCurrentChar] = useState<number>(0);
  const [isTyping, setIsTyping] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (visibleLines >= terminalLines.length) {
      const timeout = setTimeout(() => {
        setVisibleLines(0);
        setCurrentChar(0);
        setIsTyping(true);
      }, 3000);
      return () => clearTimeout(timeout);
    }

    if (isTyping) {
      const line = terminalLines[visibleLines];
      if (currentChar < line.text.length) {
        intervalRef.current = setTimeout(() => {
          setCurrentChar((prev) => prev + 1);
        }, 30);
      } else {
        intervalRef.current = setTimeout(() => {
          setVisibleLines((prev) => prev + 1);
          setCurrentChar(0);
        }, 400);
      }
    }

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [visibleLines, currentChar, isTyping]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative"
    >
      <div className="relative bg-widget-dark rounded-xl overflow-hidden shadow-elevated border border-dark-slate">
        <div className="flex items-center gap-2 px-4 py-3 bg-banner-dark border-b border-dark-slate">
          <div className="w-3 h-3 rounded-full bg-destructive-rose" />
          <div className="w-3 h-3 rounded-full bg-warning-amber" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-3 text-xs text-silver font-mono">
            agent_hub — monitor
          </span>
        </div>
        <div className="p-4 sm:p-6 font-mono text-sm space-y-2 min-h-[220px]">
          {terminalLines.map((line, index) => {
            if (index < visibleLines) {
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${line.color} text-xs sm:text-sm`}
                >
                  <span className="text-silver mr-2">$</span>
                  {line.text}
                </motion.div>
              );
            }
            if (index === visibleLines) {
              return (
                <div
                  key={index}
                  className={`${line.color} text-xs sm:text-sm`}
                >
                  <span className="text-silver mr-2">$</span>
                  {line.text.slice(0, currentChar)}
                  <span className="animate-blink text-silver">▊</span>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </motion.div>
  );
}

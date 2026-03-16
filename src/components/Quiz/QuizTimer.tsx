"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface QuizTimerProps {
  duration: number;
  onTimeUp: () => void;
  key: any;
}

const QuizTimer = ({ duration, onTimeUp, key }: QuizTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [key, duration]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const percentage = (timeLeft / duration) * 100;
  const isLow = timeLeft <= 5;

  return (
    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-3 rounded-full overflow-hidden mb-8">
      <motion.div
        initial={{ width: "100%" }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: "linear" }}
        className={cn(
          "h-full transition-colors duration-300",
          isLow ? "bg-red-500" : "bg-blue-500"
        )}
      />
      <div className="flex justify-between mt-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
        <span>Time Remaining</span>
        <span className={cn(isLow && "text-red-500 animate-pulse")}>{timeLeft}s</span>
      </div>
    </div>
  );
};

import { cn } from '@/lib/utils';
export default QuizTimer;
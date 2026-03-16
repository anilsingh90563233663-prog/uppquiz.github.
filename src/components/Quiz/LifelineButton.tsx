"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LifelineButtonProps {
  used: boolean;
  onClick: () => void;
  disabled: boolean;
}

const LifelineButton = ({ used, onClick, disabled }: LifelineButtonProps) => {
  return (
    <motion.button
      whileHover={!disabled && !used ? { scale: 1.05 } : {}}
      whileTap={!disabled && !used ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={disabled || used}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all",
        used 
          ? "bg-zinc-200 text-zinc-400 cursor-not-allowed" 
          : "bg-yellow-100 text-yellow-700 border border-yellow-200 hover:bg-yellow-200"
      )}
    >
      <Zap className={cn("w-4 h-4", used ? "text-zinc-400" : "text-yellow-500")} />
      50-50 {used && "(Used)"}
    </motion.button>
  );
};

export default LifelineButton;
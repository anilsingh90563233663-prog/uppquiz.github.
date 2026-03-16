"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins } from 'lucide-react';

interface CoinDisplayProps {
  coins: number;
}

const CoinDisplay = ({ coins }: CoinDisplayProps) => {
  return (
    <div className="flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-4 py-2 rounded-full border border-amber-200 dark:border-amber-800">
      <motion.div
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <Coins className="w-5 h-5 text-amber-500" />
      </motion.div>
      <AnimatePresence mode="wait">
        <motion.span
          key={coins}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          className="font-bold text-amber-700 dark:text-amber-400 min-w-[2ch]"
        >
          {coins}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default CoinDisplay;
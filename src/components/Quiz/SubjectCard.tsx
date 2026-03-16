"use client";

import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubjectCardProps {
  title: string;
  description: string;
  iconName: string;
  color: string;
  onClick: () => void;
}

const SubjectCard = ({ title, description, iconName, color, onClick }: SubjectCardProps) => {
  const Icon = (Icons as any)[iconName];

  return (
    <motion.div
      whileHover={{ scale: 1.02, translateY: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative group cursor-pointer overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 p-6 shadow-xl border border-zinc-100 dark:border-zinc-800"
    >
      <div className={cn("absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-150", color)} />
      
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg", color)}>
        <Icon className="text-white w-8 h-8" />
      </div>

      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">{title}</h3>
      <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{description}</p>
      
      <div className="mt-6 flex items-center text-sm font-semibold text-zinc-900 dark:text-white">
        Start Quiz
        <Icons.ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </motion.div>
  );
};

export default SubjectCard;
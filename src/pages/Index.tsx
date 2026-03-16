"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Trophy, RefreshCcw, Home, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { quizData, Subject, Question } from '@/data/quizData';
import SubjectCard from '@/components/Quiz/SubjectCard';
import QuizTimer from '@/components/Quiz/QuizTimer';
import CoinDisplay from '@/components/Quiz/CoinDisplay';
import LifelineButton from '@/components/Quiz/LifelineButton';
import { Button } from '@/components/ui/button';
import { showSuccess, showError } from '@/utils/toast';

const Index = () => {
  const [gameState, setGameState] = useState<'home' | 'quiz' | 'result'>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [coins, setCoins] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [lifelineUsed, setLifelineUsed] = useState(false);
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([]);

  const startQuiz = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState('quiz');
    setIsAnswered(false);
    setSelectedOption(null);
    setLifelineUsed(false);
    setHiddenOptions([]);
  };

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    const currentQuestion = selectedSubject!.questions[currentQuestionIndex];
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
      setCoins(prev => prev + currentQuestion.points);
      showSuccess("Correct! +10 Coins");
    } else if (optionIndex !== -1) {
      showError("Wrong Answer!");
    }

    // Auto-advance after a delay
    setTimeout(() => {
      if (currentQuestionIndex < selectedSubject!.questions.length - 1) {
        nextQuestion();
      } else {
        finishQuiz();
      }
    }, 2000);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < selectedSubject!.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOption(null);
      setHiddenOptions([]);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setIsAnswered(false);
      setSelectedOption(null);
      setHiddenOptions([]);
    }
  };

  const finishQuiz = () => {
    setGameState('result');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleTimeUp = () => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(-1); // Mark as timed out
    showError("Time's Up! Correct answer revealed.");
    
    setTimeout(() => {
      if (currentQuestionIndex < selectedSubject!.questions.length - 1) {
        nextQuestion();
      } else {
        finishQuiz();
      }
    }, 3000);
  };

  const useLifeline = () => {
    if (lifelineUsed || isAnswered) return;
    
    const currentQuestion = selectedSubject!.questions[currentQuestionIndex];
    const correctIdx = currentQuestion.correctAnswer;
    const wrongIndices = [0, 1, 2, 3].filter(i => i !== correctIdx);
    
    // Randomly pick 2 wrong indices to hide
    const toHide = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);
    setHiddenOptions(toHide);
    setLifelineUsed(true);
    showSuccess("50-50 Activated!");
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-blue-500/30">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Shield className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-black text-xl tracking-tight">UP POLICE</h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Quiz Academy</p>
            </div>
          </div>
          <CoinDisplay coins={coins} />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {gameState === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-6xl font-black tracking-tight">
                  Choose Your <span className="text-blue-600">Subject</span>
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
                  Prepare for the Uttar Pradesh Police recruitment with 50 questions per subject. 
                  Use lifelines and earn coins!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {quizData.map((subject) => (
                  <SubjectCard
                    key={subject.id}
                    title={subject.title}
                    description={subject.description}
                    iconName={subject.icon}
                    color={subject.color}
                    onClick={() => startQuiz(subject)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {gameState === 'quiz' && selectedSubject && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-2xl mx-auto"
            >
              {/* Navigation and Lifeline Bar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={prevQuestion}
                    disabled={currentQuestionIndex === 0 || isAnswered}
                    className="rounded-xl"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" /> Back
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={nextQuestion}
                    disabled={currentQuestionIndex === selectedSubject.questions.length - 1 || isAnswered}
                    className="rounded-xl"
                  >
                    Next <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                <LifelineButton 
                  used={lifelineUsed} 
                  onClick={useLifeline} 
                  disabled={isAnswered} 
                />
              </div>

              <div className="mb-8 flex justify-between items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
                    {selectedSubject.title}
                  </span>
                  <h3 className="text-2xl font-bold">
                    Question {currentQuestionIndex + 1} of {selectedSubject.questions.length}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-zinc-400 text-sm font-medium">Score</span>
                  <p className="text-2xl font-black text-blue-600">{score}</p>
                </div>
              </div>

              <QuizTimer 
                key={currentQuestionIndex} 
                duration={30} 
                onTimeUp={handleTimeUp} 
              />

              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-2xl border border-zinc-100 dark:border-zinc-800 mb-8">
                <p className="text-xl md:text-2xl font-medium leading-relaxed mb-10">
                  {selectedSubject.questions[currentQuestionIndex].text}
                </p>

                <div className="grid gap-4">
                  {selectedSubject.questions[currentQuestionIndex].options.map((option, idx) => {
                    const isCorrect = idx === selectedSubject.questions[currentQuestionIndex].correctAnswer;
                    const isSelected = selectedOption === idx;
                    const isHidden = hiddenOptions.includes(idx);
                    
                    if (isHidden) return <div key={idx} className="h-16" />;

                    let buttonClass = "w-full justify-start h-16 text-lg px-6 rounded-2xl border-2 transition-all duration-200 ";
                    
                    if (isAnswered) {
                      if (isCorrect) buttonClass += "bg-green-50 border-green-500 text-green-700 dark:bg-green-900/20 dark:text-green-400";
                      else if (isSelected) buttonClass += "bg-red-50 border-red-500 text-red-700 dark:bg-red-900/20 dark:text-red-400";
                      else buttonClass += "opacity-50 border-zinc-100 dark:border-zinc-800";
                    } else {
                      buttonClass += "hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 border-zinc-100 dark:border-zinc-800";
                    }

                    return (
                      <Button
                        key={idx}
                        variant="outline"
                        className={buttonClass}
                        onClick={() => handleAnswer(idx)}
                        disabled={isAnswered}
                      >
                        <span className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mr-4 text-sm font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center space-y-8"
            >
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Trophy className="w-16 h-16 text-amber-500" />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full"
                >
                  COMPLETED
                </motion.div>
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl font-black">Quiz Finished!</h2>
                <p className="text-zinc-500">Great effort in the {selectedSubject?.title} section.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800">
                  <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">Score</p>
                  <p className="text-3xl font-black text-blue-600">{score}/{selectedSubject?.questions.length}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800">
                  <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">Coins Earned</p>
                  <p className="text-3xl font-black text-amber-500">+{score * 10}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button 
                  size="lg" 
                  className="h-14 rounded-2xl text-lg font-bold bg-blue-600 hover:bg-blue-700"
                  onClick={() => setGameState('home')}
                >
                  <Home className="mr-2 w-5 h-5" />
                  Back to Home
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="h-14 rounded-2xl text-lg font-bold"
                  onClick={() => startQuiz(selectedSubject!)}
                >
                  <RefreshCcw className="mr-2 w-5 h-5" />
                  Try Again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Index;
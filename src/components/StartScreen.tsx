/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Play, BrainCircuit, ShieldCheck, Trophy } from "lucide-react";

export default function StartScreen({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 bg-white rounded-3xl shadow-xl border border-gray-100 max-w-2xl mx-auto">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="mb-8 p-4 bg-indigo-50 rounded-2xl"
      >
        <BrainCircuit className="w-16 h-16 text-indigo-600" />
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight"
      >
        Welcome to QuizPro
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-600 text-lg mb-8 max-w-md"
      >
        Test your knowledge across 100+ categories. 15 questions. 3 lifelines. One ultimate champion.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 w-full">
        <div className="flex flex-col items-center p-4 bg-indigo-50/50 rounded-xl">
          <ShieldCheck className="w-6 h-6 text-indigo-600 mb-2" />
          <span className="text-sm font-semibold text-gray-700">Fair Play</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-indigo-50/50 rounded-xl">
          <Trophy className="w-6 h-6 text-indigo-600 mb-2" />
          <span className="text-sm font-semibold text-gray-700">Win Prizes</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-indigo-50/50 rounded-xl">
          <Play className="w-6 h-6 text-indigo-600 mb-2" />
          <span className="text-sm font-semibold text-gray-700">Instant Fun</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-12 rounded-2xl text-xl shadow-lg shadow-indigo-200 transition-all flex items-center gap-3"
        id="start-quiz-button"
      >
        Start Quiz
        <Play className="w-6 h-6" />
      </motion.button>

      <p className="mt-6 text-gray-400 text-sm">
        Score ₹1,000 for every correct answer!
      </p>
    </div>
  );
}

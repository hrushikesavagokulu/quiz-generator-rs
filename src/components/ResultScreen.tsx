/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Trophy, RefreshCcw, Check, X, AlertCircle, TrendingUp, DollarSign, Target } from "lucide-react";

export default function ResultScreen({ 
  selectedQuestions, 
  selectedAnswers, 
  skippedQuestions, 
  onRestart 
}) {
  const analytics = selectedQuestions.reduce((acc, q, idx) => {
    const isSkipped = skippedQuestions.includes(q.id);
    const isCorrect = !isSkipped && selectedAnswers[idx] === q.correctAnswer;
    
    if (isSkipped) acc.skipped++;
    else if (isCorrect) acc.correct++;
    else acc.wrong++;
    
    return acc;
  }, { correct: 0, wrong: 0, skipped: 0 });

  const totalPossible = selectedQuestions.length;
  const score = analytics.correct * 1000;
  const accuracy = totalPossible > 0 
    ? Math.round((analytics.correct / totalPossible) * 100) 
    : 0;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 mb-8 text-center border-t-8 border-indigo-600"
      >
        <div className="inline-flex p-4 bg-indigo-50 rounded-full mb-6">
          <Trophy className="w-12 h-12 text-indigo-600" />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-2">Quiz Completed!</h1>
        <p className="text-gray-500 text-lg mb-8">Here is how you performed today</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-left">
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-indigo-600 mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Prize Won</span>
            </div>
            <div className="text-3xl font-black text-indigo-900">₹{score.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <Check className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Correct</span>
            </div>
            <div className="text-3xl font-black text-green-900">{analytics.correct}</div>
          </div>
          <div className="bg-red-50 p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-red-600 mb-1">
              <X className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Wrong</span>
            </div>
            <div className="text-3xl font-black text-red-900">{analytics.wrong}</div>
          </div>
          <div className="bg-blue-50 p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <Target className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Accuracy</span>
            </div>
            <div className="text-3xl font-black text-blue-900">{accuracy}%</div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-2xl flex items-center gap-3 mx-auto shadow-lg shadow-indigo-100 transition-all"
          id="restart-button"
        >
          <RefreshCcw className="w-6 h-6" />
          Take Quiz Again
        </motion.button>
      </motion.div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <AlertCircle className="text-indigo-600" />
          Review Your Answers
        </h2>
        <div className="space-y-4">
          {selectedQuestions.map((q, idx) => {
            const isSkipped = skippedQuestions.includes(q.id);
            const userAns = selectedAnswers[idx];
            const isCorrect = !isSkipped && userAns === q.correctAnswer;

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-6 rounded-2xl border-2 ${
                  isSkipped ? "border-blue-100 bg-blue-50/20" :
                  isCorrect ? "border-green-100 bg-green-50/20" : 
                  "border-red-100 bg-red-50/20"
                }`}
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="font-bold text-gray-900 text-lg leading-tight flex-1">
                    {idx + 1}. {q.question}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${
                    isSkipped ? "bg-blue-100 text-blue-700" :
                    isCorrect ? "bg-green-100 text-green-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {isSkipped ? <FastForward className="w-3 h-3" /> : (isCorrect ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />)}
                    {isSkipped ? "Skipped" : (isCorrect ? "Correct" : "Wrong")}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="text-sm">
                    <span className="text-gray-400 block mb-1">Your Answer:</span>
                    <span className={`font-semibold ${isSkipped ? "text-blue-600" : (isCorrect ? "text-green-700" : "text-red-600")}`}>
                      {isSkipped ? "None (Skipped)" : q.options[userAns]}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-400 block mb-1">Correct Answer:</span>
                    <span className="text-green-700 font-semibold">{q.options[q.correctAnswer]}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FastForward({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 19 22 12 13 5 13 19"></polygon><polygon points="2 19 11 12 2 5 2 19"></polygon></svg>
  );
}

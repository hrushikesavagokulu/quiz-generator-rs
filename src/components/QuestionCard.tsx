/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Circle } from "lucide-react";

export default function QuestionCard({ 
  question, 
  selectedOption, 
  onSelect, 
  reducedOptions, 
  pollData 
}) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 mb-8 max-w-3xl mx-auto w-full">
      <div className="mb-6 flex justify-between items-center">
        <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${
          question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
          question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {question.difficulty}
        </span>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-tight">
        {question.question}
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, index) => {
          const isHidden = reducedOptions.includes(index);
          const isSelected = selectedOption === index;
          const pollPercentage = pollData ? pollData[index] : null;

          if (isHidden) return null;

          return (
            <motion.button
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelect(index)}
              className={`group flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left relative overflow-hidden ${
                isSelected
                  ? "border-indigo-600 bg-indigo-50/50 shadow-md"
                  : "border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30"
              }`}
              id={`option-${index}`}
            >
              <div className="flex items-center gap-4 relative z-10">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  isSelected ? "bg-indigo-600 border-indigo-600" : "border-2 border-gray-200"
                }`}>
                  {isSelected ? (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  ) : (
                    <Circle className="w-4 h-4 text-transparent group-hover:text-gray-200" />
                  )}
                </div>
                <span className={`text-lg font-medium ${isSelected ? "text-indigo-900" : "text-gray-700"}`}>
                  {option}
                </span>
              </div>

              {pollPercentage !== null && (
                <div className="flex flex-col items-end relative z-10">
                  <span className="text-sm font-bold text-indigo-600">{pollPercentage}%</span>
                  <div className="w-16 h-1.5 bg-indigo-100 rounded-full mt-1 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pollPercentage}%` }}
                      className="h-full bg-indigo-600"
                    />
                  </div>
                </div>
              )}

              {/* Background fill for poll if active */}
              {pollPercentage !== null && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pollPercentage}%` }}
                  className="absolute left-0 top-0 bottom-0 bg-indigo-50 -z-0"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

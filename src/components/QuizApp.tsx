/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { questions as allQuestions } from "../data/questions";
import StartScreen from "./StartScreen";
import QuestionCard from "./QuestionCard";
import LifelinesPanel from "./LifelinesPanel";
import ResultScreen from "./ResultScreen";
import ProgressBar from "./ProgressBar";
import { ChevronLeft, ChevronRight, Send, Timer } from "lucide-react";

const QUIZ_LENGTH = 15;
const SECONDS_PER_QUESTION = 30;

export default function QuizApp() {
  const [gameState, setGameState] = useState("start"); // "start" | "playing" | "result"
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(new Array(QUIZ_LENGTH).fill(null));
  const [skippedQuestions, setSkippedQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  const [lifelines, setLifelines] = useState({
    fiftyFifty: { used: false },
    audiencePoll: { used: false },
    skip: { used: false }
  });

  const [reducedOptions, setReducedOptions] = useState({}); // { questionId: [index1, index2] }
  const [pollResults, setPollResults] = useState({}); // { questionId: [percent0, percent1, ...] }

  // Shuffle and Start Quiz
  const startQuiz = useCallback(() => {
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, QUIZ_LENGTH);
    setSelectedQuestions(selected);
    setCurrentIndex(0);
    setSelectedAnswers(new Array(QUIZ_LENGTH).fill(null));
    setSkippedQuestions([]);
    setLifelines({
      fiftyFifty: { used: false },
      audiencePoll: { used: false },
      skip: { used: false }
    });
    setReducedOptions({});
    setPollResults({});
    setTimeLeft(SECONDS_PER_QUESTION);
    setGameState("playing");
    setIsTimerPaused(false);
  }, []);

  // Timer logic
  useEffect(() => {
    if (gameState !== "playing" || isTimerPaused) return;

    if (timeLeft <= 0) {
      if (currentIndex < QUIZ_LENGTH - 1) {
        setCurrentIndex(prev => prev + 1);
        setTimeLeft(SECONDS_PER_QUESTION);
      } else {
        setGameState("result");
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameState, isTimerPaused, currentIndex]);

  // Prevent accidental refresh
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (gameState === "playing") {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [gameState]);

  const handleSelectOption = (index) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIndex] = index;
    setSelectedAnswers(newAnswers);
  };

  const useLifeline = (type) => {
    if (lifelines[type].used) return;

    const currentQuestion = selectedQuestions[currentIndex];

    if (type === "fiftyFifty") {
      const wrongIndices = currentQuestion.options
        .map((_, i) => i)
        .filter(i => i !== currentQuestion.correctAnswer);
      
      const toHide = wrongIndices.sort(() => 0.5 - Math.random()).slice(0, 2);
      setReducedOptions(prev => ({ ...prev, [currentQuestion.id]: toHide }));
    } 
    else if (type === "audiencePoll") {
      const correctIdx = currentQuestion.correctAnswer;
      const hiddenIndices = reducedOptions[currentQuestion.id] || [];
      
      const results = [0, 0, 0, 0];
      const correctWeight = Math.floor(Math.random() * 41) + 60; // 60-100%
      results[correctIdx] = correctWeight;

      const remaining = 100 - correctWeight;
      const availableIndices = [0, 1, 2, 3].filter(i => i !== correctIdx && !hiddenIndices.includes(i));
      
      if (availableIndices.length > 0) {
        let currentRemaining = remaining;
        availableIndices.forEach((idx, i) => {
          if (i === availableIndices.length - 1) {
            results[idx] = currentRemaining;
          } else {
            const share = Math.floor(Math.random() * (currentRemaining + 1));
            results[idx] = share;
            currentRemaining -= share;
          }
        });
      }
      
      setPollResults(prev => ({ ...prev, [currentQuestion.id]: results }));
    } 
    else if (type === "skip") {
      setSkippedQuestions(prev => [...prev, currentQuestion.id]);
      if (currentIndex < QUIZ_LENGTH - 1) {
        setCurrentIndex(prev => prev + 1);
        setTimeLeft(SECONDS_PER_QUESTION);
      } else {
        setGameState("result");
      }
    }

    setLifelines(prev => ({ ...prev, [type]: { used: true } }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_LENGTH - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(SECONDS_PER_QUESTION);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setTimeLeft(SECONDS_PER_QUESTION); // Reset timer or keep? Let's reset for fairness.
    }
  };

  const handleSubmit = () => {
    setGameState("result");
  };

  if (gameState === "start") {
    return <StartScreen onStart={startQuiz} />;
  }

  if (gameState === "result") {
    return (
      <ResultScreen 
        selectedQuestions={selectedQuestions} 
        selectedAnswers={selectedAnswers}
        skippedQuestions={skippedQuestions}
        onRestart={() => setGameState("start")}
      />
    );
  }

  const currentQuestion = selectedQuestions[currentIndex];
  const currentReduced = reducedOptions[currentQuestion?.id] || [];
  const currentPoll = pollResults[currentQuestion?.id] || null;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <Timer className={`w-5 h-5 ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-indigo-600'}`} />
          </div>
          <span className={`font-mono text-xl font-bold ${timeLeft < 10 ? 'text-red-600' : 'text-gray-700'}`}>
            00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
          </span>
        </div>
        <div className="text-sm font-black text-gray-400 tracking-widest uppercase">
          Question {currentIndex + 1} / {QUIZ_LENGTH}
        </div>
      </div>

      <ProgressBar current={currentIndex + 1} total={QUIZ_LENGTH} />

      <LifelinesPanel 
        lifelines={lifelines} 
        onUseLifeline={useLifeline}
        disabled={false}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <QuestionCard 
            question={currentQuestion}
            selectedOption={selectedAnswers[currentIndex]}
            onSelect={handleSelectOption}
            reducedOptions={currentReduced}
            pollData={currentPoll}
          />
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center mt-8">
        <motion.button
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
            currentIndex === 0 
              ? "text-gray-300 cursor-not-allowed" 
              : "text-indigo-600 hover:bg-gray-50 border border-transparent hover:border-indigo-100"
          }`}
          id="prev-button"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </motion.button>

        {currentIndex === QUIZ_LENGTH - 1 ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="flex items-center gap-2 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
            id="submit-quiz-button"
          >
            Submit Quiz
            <Send className="w-5 h-5" />
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-white text-indigo-600 rounded-xl font-bold border-2 border-indigo-50 hover:border-indigo-600 shadow-sm transition-all"
            id="next-button"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        )}
      </div>
    </div>
  );
}

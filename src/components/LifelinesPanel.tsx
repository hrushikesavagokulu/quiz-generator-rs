/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, Trash2, FastForward } from "lucide-react";
import { motion } from "motion/react";

export default function LifelinesPanel({ lifelines, onUseLifeline, disabled }) {
  return (
    <div className="flex justify-center gap-4 mb-8">
      <motion.button
        whileHover={!lifelines.fiftyFifty.used && !disabled ? { scale: 1.05 } : {}}
        whileTap={!lifelines.fiftyFifty.used && !disabled ? { scale: 0.95 } : {}}
        onClick={() => onUseLifeline("fiftyFifty")}
        disabled={lifelines.fiftyFifty.used || disabled}
        className={`flex flex-col items-center justify-center p-3 rounded-2xl w-24 transition-all border-2 ${
          lifelines.fiftyFifty.used
            ? "bg-gray-100 border-gray-200 text-gray-400 opacity-50 cursor-not-allowed"
            : "bg-white border-indigo-100 text-indigo-600 hover:border-indigo-600 shadow-sm"
        }`}
        id="lifeline-50-50"
      >
        <Trash2 className="w-6 h-6 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">50-50</span>
      </motion.button>

      <motion.button
        whileHover={!lifelines.audiencePoll.used && !disabled ? { scale: 1.05 } : {}}
        whileTap={!lifelines.audiencePoll.used && !disabled ? { scale: 0.95 } : {}}
        onClick={() => onUseLifeline("audiencePoll")}
        disabled={lifelines.audiencePoll.used || disabled}
        className={`flex flex-col items-center justify-center p-3 rounded-2xl w-24 transition-all border-2 ${
          lifelines.audiencePoll.used
            ? "bg-gray-100 border-gray-200 text-gray-400 opacity-50 cursor-not-allowed"
            : "bg-white border-indigo-100 text-indigo-600 hover:border-indigo-600 shadow-sm"
        }`}
        id="lifeline-audience-poll"
      >
        <Users className="w-6 h-6 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">Poll</span>
      </motion.button>

      <motion.button
        whileHover={!lifelines.skip.used && !disabled ? { scale: 1.05 } : {}}
        whileTap={!lifelines.skip.used && !disabled ? { scale: 0.95 } : {}}
        onClick={() => onUseLifeline("skip")}
        disabled={lifelines.skip.used || disabled}
        className={`flex flex-col items-center justify-center p-3 rounded-2xl w-24 transition-all border-2 ${
          lifelines.skip.used
            ? "bg-gray-100 border-gray-200 text-gray-400 opacity-50 cursor-not-allowed"
            : "bg-white border-indigo-100 text-indigo-600 hover:border-indigo-600 shadow-sm"
        }`}
        id="lifeline-skip"
      >
        <FastForward className="w-6 h-6 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">Skip</span>
      </motion.button>
    </div>
  );
}

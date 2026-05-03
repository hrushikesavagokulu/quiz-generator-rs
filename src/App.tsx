/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import QuizApp from "./components/QuizApp";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-[60%] -right-[5%] w-[30%] h-[30%] bg-blue-100/50 rounded-full blur-3xl opacity-50" />
      </div>

      <main className="relative z-10 py-12 px-4 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-5xl">
          <QuizApp />
        </div>
      </main>

      <footer className="relative z-10 py-8 text-center text-slate-400 text-sm">
        <p>&copy; 2024 QuizPro Elite. All rights reserved.</p>
      </footer>
    </div>
  );
}


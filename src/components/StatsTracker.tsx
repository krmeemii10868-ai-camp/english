/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart3, Award, RefreshCw, Star } from 'lucide-react';

interface StatsTrackerProps {
  totalWords: number;
  viewedWordsCount: number;
  correctCount: number;
  incorrectCount: number;
  onResetStats: () => void;
}

export function StatsTracker({
  totalWords,
  viewedWordsCount,
  correctCount,
  incorrectCount,
  onResetStats
}: StatsTrackerProps) {
  // Calculate stats values
  const accuracy = correctCount + incorrectCount > 0 
    ? Math.round((correctCount / (correctCount + incorrectCount)) * 100) 
    : 0;
  
  const completionPercentage = totalWords > 0 
    ? Math.round((viewedWordsCount / totalWords) * 100) 
    : 0;

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-[2rem] border-t-8 border-[#FFD93D] p-6 shadow-xl space-y-4">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-base font-black text-[#2D3436] flex items-center gap-1.5">
          <BarChart3 className="w-5 h-5 text-[#4FACFE]" />
          My Stats Tracker
        </h3>
        <button
          onClick={onResetStats}
          className="text-[11px] font-black uppercase text-gray-500 hover:text-red-500 transition-all flex items-center gap-1 bg-gray-50 hover:bg-red-50 px-3 py-1.5 rounded-xl border-2 border-gray-150 cursor-pointer"
          title="ล้างสถิติเพื่อเริ่มรอบใหม่"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          RESET
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-2">
        {/* Total progress */}
        <div className="bg-[#F0F4F8] p-3 rounded-2xl border-2 border-gray-100 text-center">
          <span className="text-[10px] text-gray-500 font-extrabold block uppercase tracking-wider">Progress</span>
          <span className="text-lg font-black text-gray-700">
            {viewedWordsCount}
            <span className="text-xs text-gray-400 font-bold">/{totalWords}</span>
          </span>
        </div>

        {/* Correct items count */}
        <div className="bg-[#A8E6CF]/30 p-3 rounded-2xl border-2 border-[#A8E6CF]/50 text-center">
          <span className="text-[10px] text-emerald-700 font-extrabold block uppercase tracking-wider flex items-center justify-center gap-0.5">
            <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" />
            Know it
          </span>
          <span className="text-lg font-black text-emerald-600">{correctCount}</span>
        </div>

        {/* Needs review items count */}
        <div className="bg-[#FF6B6B]/15 p-3 rounded-2xl border-2 border-[#FF6B6B]/20 text-center">
          <span className="text-[10px] text-red-600 font-extrabold block uppercase tracking-wider">Review</span>
          <span className="text-lg font-black text-[#FF6B6B]">{incorrectCount}</span>
        </div>
      </div>

      {/* Progress & Accuracy details */}
      <div className="space-y-4 pt-1">
        {/* Completion Bar */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">
            <span>Completion Rate</span>
            <span className="font-black text-[#4FACFE]">{completionPercentage}%</span>
          </div>
          <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div 
              className="h-full bg-[#4FACFE] rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(completionPercentage, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Accuracy Bar */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">
            <span>Accuracy Rate</span>
            <span className="font-black text-emerald-600">{accuracy}%</span>
          </div>
          <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div 
              className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(accuracy, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Celebration micro-header */}
      {completionPercentage === 100 && totalWords > 0 && (
        <div className="mt-4 bg-[#FFEAA7]/40 rounded-2xl p-4 border-2 border-[#FFD93D] flex items-center gap-3 animate-bounce">
          <div className="bg-[#FFD93D] p-2 rounded-xl text-amber-800">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-black text-amber-900 uppercase">CHAMPION ACHIEVEMENT!</p>
            <p className="text-[10px] text-amber-700 font-bold">คุณท่องศัพท์ครบทุกคำในหมวดนี้แล้วสุดยอดจริงๆ!</p>
          </div>
        </div>
      )}
    </div>
  );
}

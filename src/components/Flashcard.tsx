/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Volume2, HelpCircle, BookOpen, CheckCircle, Sparkles } from 'lucide-react';
import { VocabularyItem } from '../types';

interface FlashcardProps {
  item: VocabularyItem;
  isFlipped: boolean;
  onFlip: () => void;
}

export function Flashcard({ item, isFlipped, onFlip }: FlashcardProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Text-to-Speech function for pronunciation assistance
  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid flipping the card when clicking the audio icon
    if (!('speechSynthesis' in window)) return;

    // Reset speaking state
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(item.word);
    utterance.lang = 'en-US';
    utterance.rate = 0.85; // Slightly slower for clear learning

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Convert categories into helpful descriptive tag texts
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'essential': return 'ศัพท์สำคัญ (Essential)';
      case 'travel': return 'ท่องเที่ยว (Travel)';
      case 'business': return 'ธุรกิจ & วัยทำงาน (Business)';
      default: return 'คำศัพท์ที่ฉันเพิ่มเอง (Custom)';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto perspective-1000 h-[380px] cursor-pointer" onClick={onFlip}>
      {/* 3D Inner Wrapper */}
      <div
        className={`relative w-full h-full transition-transform duration-600 rounded-[2rem] transform-style-3d shadow-xl hover:shadow-2xl transition-shadow ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* FRONT SIDE (English Word) */}
        <div 
          className="absolute inset-0 w-full h-full p-8 rounded-[2rem] bg-white border-b-8 border-r-8 border-gray-200 shadow-xl flex flex-col justify-between backface-hidden select-none"
          id="flashcard-front"
        >
          {/* Top meta row */}
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold tracking-wider text-[#4FACFE] uppercase bg-[#4FACFE]/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#4FACFE]" />
              {getCategoryLabel(item.category)}
            </span>
            {item.partOfSpeech && (
              <span className="text-xs font-black text-gray-500 bg-gray-100 px-3 py-1 rounded-lg italic uppercase">
                {item.partOfSpeech}
              </span>
            )}
          </div>

          {/* Central English Word Area */}
          <div className="text-center my-auto py-4">
            <h2 className="text-4xl md:text-5xl font-black text-[#2D3436] tracking-tight break-words font-sans">
              {item.word}
            </h2>
            {item.pronunciation && (
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="text-xs font-mono font-bold text-gray-400 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">
                  {item.pronunciation}
                </span>
                <button
                  type="button"
                  onClick={handleSpeak}
                  disabled={isSpeaking}
                  aria-label="Listen to pronunciation"
                  className={`p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-[#4FACFE] transition-colors ${
                    isSpeaking ? 'text-[#4FACFE] animate-pulse bg-sky-50' : ''
                  }`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Bottom Flip Helper */}
          <div className="text-center text-xs text-gray-400 font-bold flex items-center justify-center gap-1.5 py-2 border-t border-gray-100/60">
            <HelpCircle className="w-4 h-4 text-[#4FACFE] animate-bounce" />
            <span>คลิกการ์ดเพื่อดูคำศัพท์ / Click card to reveal</span>
          </div>
        </div>

        {/* BACK SIDE (Thai Translation & Examples) */}
        <div 
          className="absolute inset-0 w-full h-full p-8 rounded-[2rem] bg-[#FF6B6B] border-b-8 border-r-8 border-[#D63031] shadow-xl text-white flex flex-col justify-between rotate-y-180 backface-hidden select-none"
          id="flashcard-back"
        >
          {/* Top meta row */}
          <div className="flex justify-between items-center border-b border-white/20 pb-3">
            <span className="text-white/75 text-xs font-bold tracking-wider uppercase">
              {item.word} {item.partOfSpeech ? `(${item.partOfSpeech})` : ''}
            </span>
            <span className="text-xs text-[#FFD93D] font-black bg-white/10 px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/20">
              <CheckCircle className="w-3.5 h-3.5 text-[#FFD93D]" />
              คำแปลภาษาไทย
            </span>
          </div>

          {/* Central Thai Translation */}
          <div className="text-center my-auto py-4">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-wide leading-tight break-words">
              {item.translation}
            </h2>
          </div>

          {/* Bottom Context Section (Example sentence) */}
          <div className="mt-auto">
            {item.exampleSentence ? (
              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 text-left">
                <span className="text-[10px] font-black text-[#FFD93D] uppercase tracking-widest block mb-1">
                  Example / ประโยคตัวอย่าง:
                </span>
                <p className="text-xs text-white/90 leading-relaxed font-sans mb-1 break-words italic">
                  "{item.exampleSentence}"
                </p>
                {item.exampleTranslation && (
                  <p className="text-xs text-white/70 leading-normal break-words font-medium">
                    {item.exampleTranslation}
                  </p>
                )}
              </div>
            ) : (
              <div className="text-center py-1 text-xs text-white/50">
                ไม่มีประโยคตัวอย่างเพิ่มเติม
              </div>
            )}
            
            {/* Flip hint */}
            <div className="text-center text-[10px] text-white/60 font-semibold mt-3">
              คลิกอีกครั้งเพื่อพลิกกลับ / Click to see word again
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

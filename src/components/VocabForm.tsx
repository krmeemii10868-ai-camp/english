/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PlusCircle, Info, Sparkles, Check } from 'lucide-react';
import { VocabularyItem } from '../types';

interface VocabFormProps {
  onAddWord: (word: Omit<VocabularyItem, 'id' | 'createdAt'>) => void;
}

export function VocabForm({ onAddWord }: VocabFormProps) {
  const [word, setWord] = useState('');
  const [translation, setTranslation] = useState('');
  const [pronunciation, setPronunciation] = useState('');
  const [partOfSpeech, setPartOfSpeech] = useState('noun');
  const [category, setCategory] = useState('custom');
  const [exampleSentence, setExampleSentence] = useState('');
  const [exampleTranslation, setExampleTranslation] = useState('');
  
  // Feedback states
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccess(false);

    // Validate inputs
    const trimmedWord = word.trim();
    const trimmedTranslation = translation.trim();

    if (!trimmedWord) {
      setErrorMsg('กรุณากรอกคำศัพท์ภาษาอังกฤษ');
      return;
    }
    if (!trimmedTranslation) {
      setErrorMsg('กรุณากรอกคำแปลภาษาไทย');
      return;
    }

    // Submit word
    onAddWord({
      word: trimmedWord,
      translation: trimmedTranslation,
      pronunciation: pronunciation.trim() || undefined,
      partOfSpeech: partOfSpeech || undefined,
      category,
      exampleSentence: exampleSentence.trim() || undefined,
      exampleTranslation: exampleTranslation.trim() || undefined,
      isCustom: true
    });

    // Reset fields
    setWord('');
    setTranslation('');
    setPronunciation('');
    setPartOfSpeech('noun');
    setCategory('custom');
    setExampleSentence('');
    setExampleTranslation('');

    // Trigger success notification
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border-t-8 border-[#4FACFE] p-8 shadow-xl space-y-5 max-w-lg mx-auto">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
        <PlusCircle className="text-[#4FACFE] w-6 h-6 font-bold" />
        <h3 className="text-xl font-black text-[#2D3436]">Add New Vocabulary</h3>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border-2 border-rose-200 text-rose-600 text-xs px-4 py-3 rounded-xl font-bold animate-pulse">
          ⚠️ {errorMsg}
        </div>
      )}

      {success && (
        <div className="bg-[#A8E6CF] border-2 border-[#81C784] text-[#2D3436] text-xs px-4 py-3 rounded-xl font-bold flex items-center gap-1.5 animate-bounce">
          <Check className="w-4 h-4 text-emerald-800" />
          เพิ่มคำศัพท์ใหม่สะสมในคลังเรียบร้อยแล้ว!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* English Word */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">
            English Word *
          </label>
          <input
            type="text"
            required
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="e.g. Adventure, Persistence..."
            className="w-full px-4 py-3 text-[#2D3436] bg-gray-50 border-2 border-gray-150 rounded-xl focus:border-[#4FACFE] focus:bg-white focus:ring-0 transition-colors outline-none text-sm"
          />
        </div>

        {/* Translation */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">
            คำแปลภาษาไทย (Meaning) *
          </label>
          <input
            type="text"
            required
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            placeholder="เช่น การผจญภัย..."
            className="w-full px-4 py-3 text-[#2D3436] bg-gray-50 border-2 border-gray-150 rounded-xl focus:border-[#4FACFE] focus:bg-white focus:ring-0 transition-colors outline-none text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Part of Speech */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">
            ชนิดคำ (Part of Speech)
          </label>
          <select
            value={partOfSpeech}
            onChange={(e) => setPartOfSpeech(e.target.value)}
            className="w-full px-3 py-2.5 text-[#2D3436] bg-gray-50 border-2 border-gray-150 rounded-xl focus:border-[#4FACFE] focus:bg-white transition-colors outline-none text-xs font-bold"
          >
            <option value="noun">noun (คำนาม)</option>
            <option value="verb">verb (คำกริยา)</option>
            <option value="adj.">adj. (คุณศัพท์)</option>
            <option value="adv.">adv. (กริยาวิเศษณ์)</option>
            <option value="pron.">pron. (สรรพนาม)</option>
            <option value="prep.">prep. (บุพบท)</option>
            <option value="other">other (อื่นๆ)</option>
          </select>
        </div>

        {/* Pronunciation */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">
            คำออกเสียง (Phonetic)
          </label>
          <input
            type="text"
            value={pronunciation}
            onChange={(e) => setPronunciation(e.target.value)}
            placeholder="/ədˈventʃər/"
            className="w-full px-3 py-2.5 text-[#2D3436] bg-gray-50 border-2 border-gray-150 rounded-xl focus:border-[#4FACFE] focus:bg-white transition-colors outline-none text-xs"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">
            หมวดหมู่ (Category)
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2.5 text-[#2D3436] bg-gray-50 border-2 border-gray-150 rounded-xl focus:border-[#4FACFE] focus:bg-white transition-colors outline-none text-xs font-bold"
          >
            <option value="custom">ส่วนตัว (Custom)</option>
            <option value="essential">คำศัพท์ทั่วไป (Essential)</option>
            <option value="travel">คำศัพท์ท่องเที่ยว (Travel)</option>
            <option value="business">คำศัพท์ธุรกิจ (Business)</option>
          </select>
        </div>
      </div>

      <div className="bg-[#FFEAA7]/40 p-4 rounded-2xl border-2 border-[#FFEAA7] space-y-3">
        <span className="text-[11px] font-black text-[#816100] flex items-center gap-1.5 uppercase tracking-wider">
          <Info className="w-3.5 h-3.5 text-amber-600" />
          ตัวเลือกเพิ่มเติม (Optional Example Sentence)
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Example English sentence */}
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
              ประโยคตัวอย่างภาษาอังกฤษ
            </label>
            <input
              type="text"
              value={exampleSentence}
              onChange={(e) => setExampleSentence(e.target.value)}
              placeholder="e.g. Life is a great adventure."
              className="w-full text-[#2D3436] bg-white text-xs px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-[#4FACFE]"
            />
          </div>

          {/* Example Thai translation */}
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
              คำแปลประโยคตัวอย่าง
            </label>
            <input
              type="text"
              value={exampleTranslation}
              onChange={(e) => setExampleTranslation(e.target.value)}
              placeholder="เช่น ชีวิตคือการผจญภัยที่ยิ่งใหญ่"
              className="w-full text-[#2D3436] bg-white text-xs px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-[#4FACFE]"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-[#4FACFE] text-white font-black rounded-xl shadow-[0_6px_0_0_#007AD9] hover:translate-y-0.5 hover:shadow-[0_4px_0_0_#007AD9] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
      >
        <Sparkles className="w-5 h-5 text-sky-100" />
        SAVE TO COLLECTION
      </button>
    </form>
  );
}

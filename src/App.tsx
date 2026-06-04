/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Settings, 
  RefreshCcw, 
  HelpCircle, 
  Sparkles, 
  Share2, 
  ChevronRight, 
  Frown, 
  Smile, 
  RotateCcw,
  BookMarked
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { VocabularyItem, CategoryFilter } from './types';
import { DEFAULT_VOCABULARY } from './data/defaultVocab';
import { Flashcard } from './components/Flashcard';
import { StatsTracker } from './components/StatsTracker';
import { VocabForm } from './components/VocabForm';
import { VocabList } from './components/VocabList';

const STORAGE_KEY = 'flashcard_vocabulary_list';

export default function App() {
  // --- STATE DECLARATIONS ---
  const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
  const [activeTab, setActiveTab] = useState<'study' | 'manage'>('study');
  
  // Study session states
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [currentCard, setCurrentCard] = useState<VocabularyItem | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Game metrics
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [sessionPlayedIds, setSessionPlayedIds] = useState<string[]>([]);
  
  // Animation key to force component remount on card cycle
  const [cardKey, setCardKey] = useState(0);

  // --- INITIALIZE VOCABULARY FROM LOCAL STORAGE ---
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setVocabulary(JSON.parse(stored));
      } else {
        // First-time setup: pre-populate with beautiful default datasets
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_VOCABULARY));
        setVocabulary(DEFAULT_VOCABULARY);
      }
    } catch (e) {
      console.error('Failed to parse vocabulary from localStorage', e);
      setVocabulary(DEFAULT_VOCABULARY);
    }
  }, []);

  // --- PERSIST VOCABULARY TO LOCAL STORAGE ---
  const saveVocabulary = (newVocab: VocabularyItem[]) => {
    setVocabulary(newVocab);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newVocab));
    } catch (e) {
      console.error('Failed to write vocabulary to localStorage', e);
    }
  };

  // --- FILTERED CANDIDATES FOR STUDY ---
  const getStudyCandidates = (): VocabularyItem[] => {
    if (selectedCategory === 'all') return vocabulary;
    return vocabulary.filter((item) => item.category === selectedCategory);
  };

  // --- CARD RANDOMIZER ENGINE ---
  const handleNextCard = () => {
    const candidates = getStudyCandidates();
    if (candidates.length === 0) {
      setCurrentCard(null);
      setIsFlipped(false);
      return;
    }

    setIsFlipped(false);

    // If there is only 1 candidate, we have no alternative but to show it
    if (candidates.length === 1) {
      setCurrentCard(candidates[0]);
      setCardKey((prev) => prev + 1);
      return;
    }

    // Filter out the active card ID to prevent immediate repeating
    const eligibleWords = candidates.filter((item) => !currentCard || item.id !== currentCard.id);
    
    // Choose a random card from pool
    const randomIndex = Math.floor(Math.random() * eligibleWords.length);
    const chosen = eligibleWords[randomIndex];
    
    setCurrentCard(chosen);
    setCardKey((prev) => prev + 1);
  };

  // Switch card whenever the vocabulary or category filter changes
  useEffect(() => {
    if (vocabulary.length > 0) {
      const candidates = getStudyCandidates();
      if (candidates.length > 0) {
        // If current card is still available in the filtered set, keep it, otherwise pick random
        const remainsAvailable = currentCard && candidates.some((c) => c.id === currentCard.id);
        if (!remainsAvailable) {
          const randomIndex = Math.floor(Math.random() * candidates.length);
          setCurrentCard(candidates[randomIndex]);
          setIsFlipped(false);
          setCardKey((prev) => prev + 1);
        }
      } else {
        setCurrentCard(null);
        setIsFlipped(false);
      }
    } else {
      setCurrentCard(null);
      setIsFlipped(false);
    }
  }, [selectedCategory, vocabulary]);

  // --- ADD WORD ACTION ---
  const handleAddWord = (wordData: Omit<VocabularyItem, 'id' | 'createdAt'>) => {
    const newWord: VocabularyItem = {
      ...wordData,
      id: `custom-${Date.now()}`,
      createdAt: Date.now(),
    };
    const updated = [newWord, ...vocabulary];
    saveVocabulary(updated);
  };

  // --- DELETE WORD ACTION ---
  const handleDeleteWord = (id: string) => {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบคำศัพท์นี้ออกจากคลัง?')) {
      const updated = vocabulary.filter((item) => item.id !== id);
      saveVocabulary(updated);
      
      // If deleted card was currently studied, cycle to next
      if (currentCard && currentCard.id === id) {
        handleNextCard();
      }
    }
  };

  // --- RESET STATS ACTION ---
  const handleResetStats = () => {
    setCorrectCount(0);
    setIncorrectCount(0);
    setSessionPlayedIds([]);
  };

  // --- RESTORE ORIGINAL DEFAULT VOCABULARIES ---
  const handleRestoreDefaults = () => {
    if (confirm('ระบบจะเขียนทับคลังด้วยคำศัพท์พื้นฐาน 16 คำแบบเริ่มต้น ต้องการดำเนินการต่อหรือไม่?')) {
      saveVocabulary(DEFAULT_VOCABULARY);
      handleResetStats();
      alert('คืนค่าเริ่มต้นเรียบร้อยแล้ว!');
    }
  };

  // --- RECORD ACTIVE RECALL RESPONSE ---
  const handleRecordResponse = (remembered: boolean) => {
    if (!currentCard) return;

    // Track active item ID in the study session list
    if (!sessionPlayedIds.includes(currentCard.id)) {
      setSessionPlayedIds((prev) => [...prev, currentCard.id]);
    }

    if (remembered) {
      setCorrectCount((prev) => prev + 1);
    } else {
      setIncorrectCount((prev) => prev + 1);
    }

    // Advance to next card smoothly!
    setTimeout(() => {
      handleNextCard();
    }, 450);
  };

  // Pre-fetch count stats
  const activeCandidates = getStudyCandidates();

  return (
    <div className="min-h-screen bg-[#F0F4F8] text-[#2D3436] font-sans pb-16 relative overflow-hidden">
      {/* Decorative Vibrant Accents */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-[#FFEAA7]/40 rounded-full filter blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 left-[-100px] w-[500px] h-[500px] bg-[#A8E6CF]/30 rounded-full filter blur-3xl -z-10"></div>

      {/* HEADER NAVBAR */}
      <header className="max-w-6xl mx-auto px-4 pt-6 pb-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b-4 border-[#FFD93D] pb-6">
          {/* Logo & Headline */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="bg-[#FF6B6B] text-white p-3.5 rounded-[1.2rem] shadow-lg transform -rotate-3 border-2 border-white">
              <BookOpen className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-[#2D3436] tracking-tight flex items-center justify-center md:justify-start gap-1.5">
                Flashcard <span className="text-[#4FACFE]">Fun!</span>
                <span className="text-xs bg-[#FFD93D] text-[#2D3436] px-3 py-1 rounded-full font-black border-2 border-[#2D3436] shadow-sm">
                  Active Recall
                </span>
               </h1>
               <p className="text-xs text-gray-400 font-bold tracking-wide uppercase mt-1">
                 ท่องศัพท์ 3D คล่องแคล่ว ท่องจำแม่นยำด้วยการทดสอบตนเองสไตล์เกมเมอร์!
               </p>
            </div>
          </div>

          {/* Tab Navigation Segment Control */}
          <div className="bg-gray-200/55 p-1.5 rounded-2xl flex items-center border-2 border-gray-150 shadow-sm">
            <button
              onClick={() => setActiveTab('study')}
              className={`px-5 py-3 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'study'
                  ? 'bg-[#4FACFE] text-white shadow-[0_4px_0_0_#007AD9] translate-y-[-2px]'
                  : 'text-gray-500 hover:text-[#2D3436]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-sky-100" />
              โหมดฝึกจำคำศัพท์ (Study Mode)
            </button>
            <button
              onClick={() => setActiveTab('manage')}
              className={`px-5 py-3 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'manage'
                  ? 'bg-[#A8E6CF] text-[#2D3436] shadow-[0_4px_0_0_#81C784] translate-y-[-2px] border border-[#81C784]/20'
                  : 'text-gray-500 hover:text-[#2D3436]'
              }`}
            >
              <Settings className="w-4 h-4 text-emerald-800" />
              คำศัพท์ & จัดการคลัง (Vocabulary)
            </button>
          </div>
        </div>
      </header>

      {/* CORE BODY WRAPPER */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        <AnimatePresence mode="wait">
          {/* STUDY MODE WINDOW */}
          {activeTab === 'study' && (
            <motion.div
              key="study-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* LEFT SIDE: Active Category Selection & Controller */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white rounded-[2rem] border-t-8 border-[#A8E6CF] p-6 shadow-xl">
                  <h3 className="text-sm font-black text-[#2D3436] mb-4 flex items-center gap-1.5 uppercase tracking-wide">
                    <BookMarked className="w-5 h-5 text-[#4FACFE]" />
                    Select Category
                  </h3>
                  
                  {/* Category Filter Vertical Buttons */}
                  <div className="space-y-2.5">
                    {[
                      { key: 'all', label: 'คำศัพท์ทั้งหมด', count: vocabulary.length, desc: 'รวมศัพท์ทั้งหมดในบัญชี' },
                      { key: 'essential', label: 'ศัพท์ทั่วไป (Essential)', count: vocabulary.filter(v => v.category === 'essential').length, desc: 'ศัพท์สำคัญที่พบบ่อยในบทเรียน' },
                      { key: 'travel', label: 'การท่องเที่ยว (Travel)', count: vocabulary.filter(v => v.category === 'travel').length, desc: 'สำนวนพกพาสะดวกเดินทาง' },
                      { key: 'business', label: 'ธุรกิจ & การทำงาน', count: vocabulary.filter(v => v.category === 'business').length, desc: 'คำศัพท์วัยทำงานและออฟฟิศ' },
                      { key: 'custom', label: 'คำศัพท์ของฉันเอง (Custom)', count: vocabulary.filter(v => v.isCustom).length, desc: 'ศัพท์ที่คุณเพิ่มด้วยตัวเอง' }
                    ].map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => setSelectedCategory(cat.key as CategoryFilter)}
                        className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                          selectedCategory === cat.key
                            ? 'bg-[#FFEAA7] border-[#FFD93D] text-[#2D3436] font-extrabold shadow-[0_3px_0_0_#F1C40F]'
                            : 'bg-gray-50 border-gray-150 hover:border-gray-200 text-[#2D3436]'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-black">{cat.label}</p>
                          <p className={`text-[10px] mt-0.5 font-bold ${selectedCategory === cat.key ? 'text-[#816100]' : 'text-gray-400'}`}>
                            {cat.desc}
                          </p>
                        </div>
                        <span className={`text-[10px] font-mono font-black px-2.5 py-1 rounded-full ${
                          selectedCategory === cat.key ? 'bg-amber-100 text-[#816100] border border-[#FFD93D]' : 'bg-gray-150 text-gray-500'
                        }`}>
                          {cat.count}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Reset defaults button in footer of filters */}
                  <div className="border-t border-gray-100 mt-5 pt-4">
                    <button
                      onClick={handleRestoreDefaults}
                      className="w-full text-center text-xs text-gray-400 hover:text-red-500 font-bold uppercase transition-colors py-2 flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-red-50 rounded-xl border border-gray-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Restore Defaults / คืนค่าเริ่มต้น
                    </button>
                  </div>
                </div>

                {/* STATS MODULE (Displays below filters) */}
                <StatsTracker
                  totalWords={activeCandidates.length}
                  viewedWordsCount={Math.min(sessionPlayedIds.length, activeCandidates.length)}
                  correctCount={correctCount}
                  incorrectCount={incorrectCount}
                  onResetStats={handleResetStats}
                />
              </div>

              {/* RIGHT SIDE: Interactive Flashcard Panel */}
              <div className="lg:col-span-8 flex flex-col items-center justify-center space-y-6">
                {currentCard ? (
                  <div className="w-full flex flex-col items-center space-y-6">
                    {/* Active Learning Area Header */}
                    <div className="text-center">
                      <span className="text-xs font-black tracking-widest text-[#4FACFE] uppercase">
                        Active Recall Mode
                      </span>
                      <p className="text-sm font-semibold text-gray-400 mt-0.5">
                        คำศัพท์แผ่นที่ {sessionPlayedIds.length + 1} ในรอบนี้
                      </p>
                    </div>

                    {/* Animated card transition swap wrapper */}
                    <div className="w-full">
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={cardKey}
                          initial={{ opacity: 0, scale: 0.95, x: 20 }}
                          animate={{ opacity: 1, scale: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95, x: -20 }}
                          transition={{ duration: 0.25, type: 'spring', damping: 20 }}
                        >
                          <Flashcard
                            item={currentCard}
                            isFlipped={isFlipped}
                            onFlip={() => setIsFlipped(!isFlipped)}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* INTERACTIVE STUDY RESPONSE CONTROLS */}
                    <div className="w-full max-w-md flex flex-col space-y-4">
                      {isFlipped ? (
                        /* Self-assessment button pad shown once answer is revealed */
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-2.5"
                        >
                          <p className="text-center text-xs font-black text-gray-500 uppercase tracking-wide mb-1">
                            จำคำศัพท์ได้หรือไม่? (Self Assessment feedback)
                          </p>
                          <div className="grid grid-cols-2 gap-4">
                            {/* Incorrect action */}
                            <button
                              type="button"
                              onClick={() => handleRecordResponse(false)}
                              className="bg-[#FF6B6B] hover:bg-[#FF6B6B]/95 text-white font-black uppercase text-xs py-3.5 rounded-2xl cursor-pointer shadow-[0_5px_0_0_#D63031] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                              <Frown className="w-4 h-4 text-rose-100" />
                              จำไม่ได้ (Review Again)
                            </button>

                            {/* Correct action */}
                            <button
                              type="button"
                              onClick={() => handleRecordResponse(true)}
                              className="bg-[#A8E6CF] text-[#2D3436] font-black uppercase text-xs py-3.5 rounded-2xl cursor-pointer shadow-[0_5px_0_0_#81C784] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 border border-[#81C784]/25"
                            >
                              <Smile className="w-4 h-4 text-[#81C784]" />
                              จำได้แล้ว! (I Know It)
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        /* Guide row when unflipped */
                        <div className="text-center text-xs text-gray-500 font-extrabold py-2.5 uppercase bg-white rounded-xl border-2 border-gray-200">
                          แตะที่การ์ดเพื่อสำรวจคำเฉลย (Tap to see visual answer)
                        </div>
                      )}

                      {/* Manual Next / Randomize Switcher */}
                      <div className="flex justify-between items-center pt-3 border-t-2 border-gray-200">
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                          Skip or Pick Randomly
                        </span>
                        <button
                          onClick={handleNextCard}
                          className="bg-[#FFD93D] text-[#2D3436] font-black pointer-events-auto text-xs px-5 py-3 rounded-2xl cursor-pointer shadow-[0_5px_0_0_#F1C40F] hover:translate-y-[1px] hover:shadow-[0_4px_0_0_#F1C40F] active:translate-y-1 active:shadow-none transition-all flex items-center gap-1.5"
                        >
                          สุ่มคำถัดไป (Next Card)
                          <ChevronRight className="w-4 h-4 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Empty candidates fallback layout */
                  <div className="bg-white rounded-[2rem] p-12 text-center max-w-md w-full my-auto shadow-xl border-t-8 border-[#FFD93D] space-y-4">
                    <div className="bg-[#FFEAA7]/40 p-4 rounded-full text-amber-500 border-2 border-[#FFD93D] w-16 h-16 flex items-center justify-center mx-auto">
                      <HelpCircle className="w-8 h-8 stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-[#2D3436]">ไม่มีคำศัพท์ในหมวดหมู่นี้</h4>
                      <p className="text-xs text-gray-400 mt-1.5 leading-relaxed font-bold">
                        คลังเก็บหมวดหมู่นี้ยังว่างอยู่ คุณสามารถเปลี่ยนประเภทหมวดหมู่เป้าหมายด้านซ้าย หรือคลิกเพื่อเพิ่มคำศัพท์ใหม่ได้ทันที!
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('manage')}
                      className="mt-3 text-xs bg-[#4FACFE] text-white font-black py-3 px-6 rounded-xl shadow-[0_4px_0_0_#007AD9] hover:translate-y-0.5 active:translate-y-1 active:shadow-none cursor-pointer transition-all"
                    >
                      ไปที่จัดการคลังคำศัพท์
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* VOCAL BULARY MANAGEMENT WINDOW */}
          {activeTab === 'manage' && (
            <motion.div
              key="manage-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Form segment at top content */}
              <VocabForm onAddWord={handleAddWord} />

              {/* Data list view below */}
              <VocabList 
                vocabulary={vocabulary} 
                onDeleteWord={handleDeleteWord} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

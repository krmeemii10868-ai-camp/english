/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Trash2, Filter, Info, Layers, BookMarked } from 'lucide-react';
import { VocabularyItem } from '../types';

interface VocabListProps {
  vocabulary: VocabularyItem[];
  onDeleteWord: (id: string) => void;
}

export function VocabList({ vocabulary, onDeleteWord }: VocabListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter vocabulary based on search query and category
  const filteredVocabulary = vocabulary.filter((item) => {
    const matchesSearch = 
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.pronunciation && item.pronunciation.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Convert categories into helpful badge designs
  const renderCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'essential':
        return (
          <span className="text-[11px] font-semibold text-teal-600 bg-teal-50 border border-teal-100 rounded-full px-2 py-0.5 whitespace-nowrap">
            Essential
          </span>
        );
      case 'travel':
        return (
          <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-2 py-0.5 whitespace-nowrap">
            Travel
          </span>
        );
      case 'business':
        return (
          <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-2 py-0.5 whitespace-nowrap">
            Business
          </span>
        );
      default:
        return (
          <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-2 py-0.5 whitespace-nowrap">
            Custom
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-[2rem] border-t-8 border-[#A8E6CF] p-8 shadow-xl space-y-5 max-w-4xl mx-auto">
      {/* Title & Stats Meta */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          <BookMarked className="text-[#4FACFE] w-6 h-6 stroke-[2.5]" />
          <h3 className="text-xl font-black text-[#2D3436]">My Word Bank</h3>
        </div>
        <span className="px-3.5 py-1.5 bg-gray-150 rounded-full text-xs font-bold text-gray-500 uppercase">
          {vocabulary.length} Total Words
        </span>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาตามคำศัพท์, คำแปล หรือคำอ่านสะกด..."
            className="w-full text-[#2D3436] bg-gray-50 border-2 border-gray-150 rounded-xl focus:border-[#4FACFE] focus:bg-white transition-colors py-2.5 pl-10 pr-4 outline-none text-sm font-medium"
          />
        </div>

        {/* Category Dropdown */}
        <div className="relative flex items-center bg-gray-50 border-2 border-gray-150 rounded-xl px-2">
          <Filter className="w-4 h-4 text-gray-400 ml-2 mr-1" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-[#2D3436] bg-gray-50 text-xs font-black px-2 py-2.5 pr-6 rounded-lg focus:outline-none cursor-pointer border-none"
          >
            <option value="all">ทุกหมวดหมู่ (All)</option>
            <option value="essential">ทั่วไป (Essential)</option>
            <option value="travel">ท่องเที่ยว (Travel)</option>
            <option value="business">ธุรกิจ (Business)</option>
            <option value="custom">ส่วนตัว (Custom)</option>
          </select>
        </div>
      </div>

      {/* Table Container with custom layout */}
      <div className="border-2 border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-gray-50/20">
        <div className="max-h-[460px] overflow-y-auto">
          {filteredVocabulary.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-55 border-b-2 border-gray-100 text-gray-500 text-xs font-bold uppercase sticky top-0 z-10">
                <tr>
                  <th className="px-5 py-3.5">คำศัพท์ & Phonic</th>
                  <th className="px-5 py-3.5">คำแปลพากย์ไทย</th>
                  <th className="px-5 py-3.5">หมวดหมู่</th>
                  <th className="px-4 py-3.5 text-center">ลบ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-[#2D3436] bg-white">
                {filteredVocabulary.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F0FFF4] transition-colors">
                    {/* Word Column */}
                    <td className="px-5 py-4">
                      <div className="font-black text-lg text-[#2D3436]">{item.word}</div>
                      <div className="flex gap-2 items-center mt-1">
                        {item.partOfSpeech && (
                          <span className="text-[10px] font-bold text-gray-400 italic bg-gray-100 rounded px-1.5 py-0.5 uppercase">
                            {item.partOfSpeech}
                          </span>
                        )}
                        {item.pronunciation && (
                          <span className="text-[10px] font-mono text-gray-400 font-bold">{item.pronunciation}</span>
                        )}
                      </div>
                    </td>

                    {/* Translation & Context Translation Column */}
                    <td className="px-5 py-4 max-w-xs">
                      <div className="font-bold text-gray-700 text-base">{item.translation}</div>
                      {item.exampleSentence && (
                        <div className="text-xs text-gray-400 mt-1.5 italic font-medium break-words leading-relaxed" title={item.exampleSentence}>
                          "{item.exampleSentence}"
                        </div>
                      )}
                    </td>

                    {/* Category Column */}
                    <td className="px-5 py-4">
                      {renderCategoryBadge(item.category)}
                    </td>

                    {/* Action Column */}
                    <td className="px-4 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => onDeleteWord(item.id)}
                        className="p-2 rounded-xl text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors mx-auto cursor-pointer border border-transparent hover:border-red-150"
                        title="ลบคำศัพท์"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            /* Empty State */
            <div className="py-20 text-center flex flex-col items-center justify-center space-y-3 bg-white">
              <div className="bg-gray-50 p-5 rounded-full text-[#4FACFE] border-2 border-gray-100 mb-2">
                <Layers className="w-8 h-8 stroke-[2.5]" />
              </div>
              <h4 className="text-sm font-black text-[#2D3436]">ยังไม่พบคำศัพท์ที่อยากเรียน</h4>
              <p className="text-xs text-gray-400 max-w-xs mx-auto px-4">
                ไม่มีข้อมูลคำศัพท์ที่ท่านพิมพ์ค้นหา ลองปรับหมวดหมู่หรือคลิกเพิ่มคำโปรดของคุณเพิ่มลงในคลังด้านซ้ายได้เลย!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Usage Info footer inside Vocabulary panel */}
      <div className="bg-[#FFEAA7]/40 border-2 border-[#FFEAA7] rounded-2xl p-5 flex gap-3 text-left">
        <Info className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-[#816100] space-y-1">
          <p className="font-extrabold text-sm uppercase tracking-wide">💡 Auto-Save (LocalStorage Enabled)</p>
          <p className="text-amber-800 leading-relaxed font-semibold">
            คำศัพท์สะสมของคุณจะเซฟเก็บเข้าเว็บบราว์เซอร์อัตโนมัติ 
            ถึงแม้ปิดหน้าต่างเว็บนี้ไปแล้ว เมื่อเปิดกลับเข้ามาใหม่ ระบบก็จะจำบทเรียนเดิมของคุณไว้คุ้มค่าต่อเนื่อง 2 เท่า!
          </p>
        </div>
      </div>
    </div>
  );
}

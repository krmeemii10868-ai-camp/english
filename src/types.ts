/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  pronunciation?: string;
  partOfSpeech?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  category: string;
  isCustom?: boolean;
  createdAt: number;
}

export type CategoryFilter = 'all' | 'essential' | 'travel' | 'business' | 'custom';

export interface StudyStats {
  totalViewed: number;
  correctCount: number;
  incorrectCount: number;
  sessionWordsPlayed: string[]; // List of IDs played in this session to prevent immediate repeats
}

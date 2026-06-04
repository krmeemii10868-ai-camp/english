/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VocabularyItem } from '../types';

export const DEFAULT_VOCABULARY: VocabularyItem[] = [
  // Essential Category (คำศัพท์ทั่วไปที่ใช้บ่อย)
  {
    id: 'ess-1',
    word: 'Acquire',
    translation: 'ได้รับมา, ได้เรียนรู้',
    pronunciation: '/əˈkwaɪər/',
    partOfSpeech: 'verb',
    exampleSentence: 'She managed to acquire a good knowledge of English in a short time.',
    exampleTranslation: 'เธอสามารถเรียนรู้และเข้าใจภาษาอังกฤษอย่างดีได้ในระยะเวลาอันสั้น',
    category: 'essential',
    createdAt: 1717510000000
  },
  {
    id: 'ess-2',
    word: 'Benevolent',
    translation: 'เมตตากรุณา, มีใจโอบอ้อมอารี',
    pronunciation: '/bəˈnevələnt/',
    partOfSpeech: 'adj.',
    exampleSentence: 'The benevolent businessman donated a large sum of money to the local school.',
    exampleTranslation: 'นักธุรกิจผู้มีใจโอบอ้อมอารีได้บริจาคเงินจำนวนมากให้แก่โรงเรียนในท้องถิ่น',
    category: 'essential',
    createdAt: 1717510000001
  },
  {
    id: 'ess-3',
    word: 'Meticulous',
    translation: 'พิถีพิถัน, ประณีตละเอียดลออ',
    pronunciation: '/məˈtɪkjələs/',
    partOfSpeech: 'adj.',
    exampleSentence: 'The architect was meticulous in every detail of the design.',
    exampleTranslation: 'สถาปนิกมีความพิถีพิถันในทุกรายละเอียดของการออกแบบ',
    category: 'essential',
    createdAt: 1717510000002
  },
  {
    id: 'ess-4',
    word: 'Resilient',
    translation: 'ยืดหยุ่น, ฟื้นตัวได้เร็วจากอุปสรรค',
    pronunciation: '/rɪˈzɪliənt/',
    partOfSpeech: 'adj.',
    exampleSentence: 'Children are often remarkably resilient when faced with difficult situations.',
    exampleTranslation: 'เด็กๆ มักจะฟื้นตัวจากสภาวะยากลำบากได้อย่างรวดเร็วอย่างน่าทึ่ง',
    category: 'essential',
    createdAt: 1717510000003
  },
  {
    id: 'ess-5',
    word: 'Vague',
    translation: 'กำกวม, คลุมเครือ, ไม่ชัดเจน',
    pronunciation: '/veɪɡ/',
    partOfSpeech: 'adj.',
    exampleSentence: 'His explanation was too vague, leaving us even more confused.',
    exampleTranslation: 'คำอธิบายของเขาคลุมเครือเกินไป ทำให้พวกเรายิ่งสับสนมากกว่าเดิม',
    category: 'essential',
    createdAt: 1717510000004
  },
  {
    id: 'ess-6',
    word: 'Simultaneous',
    translation: 'ที่เกิดขึ้นพร้อมกัน',
    pronunciation: '/ˌsaɪməlˈteɪniəs/',
    partOfSpeech: 'adj.',
    exampleSentence: 'There were simultaneous broadcast versions of the concert on TV and radio.',
    exampleTranslation: 'มีการถ่ายทอดสดคอนเสิร์ตพร้อมกันทั้งทางโทรทัศน์และวิทยุ',
    category: 'essential',
    createdAt: 1717510000005
  },

  // Travel Category (ท่องเที่ยวแปะป้าย)
  {
    id: 'trv-1',
    word: 'Itinerary',
    translation: 'แผนการเดินทาง, กำหนดการเดินทาง',
    pronunciation: '/aɪˈtɪnəreri/',
    partOfSpeech: 'noun',
    exampleSentence: 'We must finalize our travel itinerary before booking the flights.',
    exampleTranslation: 'พวกเราต้องสรุปแผนการเดินทางให้เรียบร้อยก่อนทำการจองเที่ยวบิน',
    category: 'travel',
    createdAt: 1717510001000
  },
  {
    id: 'trv-2',
    word: 'Picturesque',
    translation: 'สวยงามราวกับภาพวาด',
    pronunciation: '/ˌpɪktʃəˈresk/',
    partOfSpeech: 'adj.',
    exampleSentence: 'The historic village was extremely picturesque with its small stone houses.',
    exampleTranslation: 'หมู่บ้านโบราณแห่งนี้สวยงามราวกับภาพวาดด้วยบ้านหินหลังเล็กๆ',
    category: 'travel',
    createdAt: 1717510001001
  },
  {
    id: 'trv-3',
    word: 'Souvenir',
    translation: 'ของที่ระลึก, ของฝาก',
    pronunciation: '/ˌsuːvəˈnɪr/',
    partOfSpeech: 'noun',
    exampleSentence: 'I bought a tiny model of the Eiffel Tower as a souvenir from Paris.',
    exampleTranslation: 'ฉันซื้อหอไอเฟลจำลองขนาดจิ๋วมาเป็นของที่ระลึกจากปารีส',
    category: 'travel',
    createdAt: 1717510001002
  },
  {
    id: 'trv-4',
    word: 'Hospitality',
    translation: 'การต้อนรับขับสู้ด้วยความอบอุ่น',
    pronunciation: '/ˌhɑːspɪˈtæləti/',
    partOfSpeech: 'noun',
    exampleSentence: 'The local people are famous for their hospitality and kindness.',
    exampleTranslation: 'ผู้คนในท้องถิ่นขึ้นชื่อในเรื่องของการต้อนรับที่อบอุ่นเป็นกันเองและความมีน้ำใจ',
    category: 'travel',
    createdAt: 1717510001003
  },
  {
    id: 'trv-5',
    word: 'Destination',
    translation: 'จุดหมายปลายทาง',
    pronunciation: '/ˌdestɪˈneɪʃn/',
    partOfSpeech: 'noun',
    exampleSentence: 'After floating in the sea for hours, the island finally became we reach our destination.',
    exampleTranslation: 'หลังจากลอยคออยู่ในทะเลอยู่หลายชั่วโมง ในที่สุดเจาะจงจุดหมายปลายทางของเราก็คือเกาะนั้น',
    category: 'travel',
    createdAt: 1717510001004
  },

  // Business Category (ธุรกิจและการทำงาน)
  {
    id: 'bus-1',
    word: 'Collaborate',
    translation: 'ร่วมมือกันทำงาน, ประสานงาน',
    pronunciation: '/kəˈlæbəreɪt/',
    partOfSpeech: 'verb',
    exampleSentence: 'Teams from different departments need to collaborate to achieve this quarter’s goals.',
    exampleTranslation: 'ทีมจากแผนกต่างๆ จำเป็นต้องร่วมมือกันทำงานเพื่อบรรลุเป้าหมายของไตรมาสนี้',
    category: 'business',
    createdAt: 1717510002000
  },
  {
    id: 'bus-2',
    word: 'Lucrative',
    translation: 'ที่ทำกำไรงาม, ได้ผลประโยชน์สูง',
    pronunciation: '/ˈluːkrətɪv/',
    partOfSpeech: 'adj.',
    exampleSentence: 'The software company turned out to be a highly lucrative business venture.',
    exampleTranslation: 'บริษัทซอฟต์แวร์แห่งนี้กลายเป็นการลงทุนทางธุรกิจที่สามารถทำกำไรได้อย่างงดงาม',
    category: 'business',
    createdAt: 1717510002001
  },
  {
    id: 'bus-3',
    word: 'Negotiate',
    translation: 'เจรจาต่อรอง',
    pronunciation: '/nɪˈɡoʊʃieɪt/',
    partOfSpeech: 'verb',
    exampleSentence: 'Both parties met in the conference room to negotiate the terms of the contract.',
    exampleTranslation: 'ทั้งสองฝ่ายได้พบกันในห้องประชุมเพื่อเจรจาต่อรองเกี่ยวกับข้อตกลงในสัญญา',
    category: 'business',
    createdAt: 1717510002002
  },
  {
    id: 'bus-4',
    word: 'Precedent',
    translation: 'สิ่งที่มีแบบแผนอยู่ก่อนแล้ว, บรรทัดฐาน',
    pronunciation: '/ˈpresɪdənt/',
    partOfSpeech: 'noun',
    exampleSentence: 'The decision set an important precedent for future business transactions.',
    exampleTranslation: 'การตัดสินใจในครั้งนี้ได้สร้างบรรทัดฐานที่สำคัญสำหรับการทำธุรกรรมในอนาคต',
    category: 'business',
    createdAt: 1717510002003
  },
  {
    id: 'bus-5',
    word: 'Redundant',
    translation: 'ที่ซ้ำซ้อน, ที่ไร้ประโยชน์/เกินความจำเป็น',
    pronunciation: '/rɪˈdʌndənt/',
    partOfSpeech: 'adj.',
    exampleSentence: 'Implementing the new software made several manual entry processes redundant.',
    exampleTranslation: 'การนำซอฟต์แวร์ใหม่เข้ามาใช้งานทำให้กระบวนการป้อนข้อมูลด้วยมือที่ซ้ำซ้อนหลายอย่างหมดความจำเป็นไป',
    category: 'business',
    createdAt: 1717510002004
  }
];

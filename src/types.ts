export type Screen = 'home' | 'reveal' | 'result' | 'collection';

export interface NostalgiaItem {
  id: number;
  name: string;
  category: string;
  themeColor: string;
  description: string;
  memoryQuote: string;
  era: string;
  keywords: string[];
}

export interface GachaResult {
  item: NostalgiaItem;
  birthYear: number;
  date: string;
}

export interface TodayRecord {
  date: string;
  birthYear: number;
  itemId: number;
}

export interface CollectionData {
  discovered: number[];
}

export interface StreakData {
  currentStreak: number;
  lastDate: string;
}

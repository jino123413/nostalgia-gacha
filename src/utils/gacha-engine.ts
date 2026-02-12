import { GachaResult } from '../types';
import { nostalgiaItems } from '../data/nostalgia-items';
import { dailyMessages } from '../data/daily-messages';

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function getTodayString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function getItemForBirthYear(birthYear: number): GachaResult {
  const today = getTodayString();
  const hash = hashCode(today + String(birthYear) + 'nostalgia-gacha');
  const itemIndex = hash % nostalgiaItems.length;
  const item = nostalgiaItems[itemIndex];
  return { item, birthYear, date: today };
}

export function getDailyMessage(): string {
  const today = getTodayString();
  const idx = hashCode(today + 'nostalgia-msg') % dailyMessages.length;
  return dailyMessages[idx];
}

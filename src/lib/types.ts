export type SummaryMode = 'short' | 'detailed' | 'bullet';
export type SummaryTone = 'professional' | 'simple' | 'student';

export interface SummaryHistoryItem {
  id: string;
  originalText: string;
  summary: string;
  mode: SummaryMode;
  tone: SummaryTone;
  createdAt: number;
}

export interface Note {
  id: string;
  text?: string; 
  title?: string;
  description?: string;
  tag?: 'work' | 'personal';
  createdAt: string;
  reminderDate?: string;
  reminderTime?: string; 
  timeoutId?: number; 
}

export interface DateRange {
  id: string;
  start: string; 
  end: string; 
  label: string; 
}

export interface NotesData {
  [dateKey: string]: Note[];
}

export interface RangeNotesData {
  [rangeId: string]: Note[];
}

export interface CalendarData {
  singleNotes: NotesData;
  rangeNotes: RangeNotesData;
  ranges: DateRange[];
}

export type Theme = 'light' | 'dark';

export interface UserProfile {
  name: string;
  email: string;
  mobile: string;
  avatar?: string;
}
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'First' | 'Second' | 'Dessert';
  price?: number;
}

export interface HistoryEvent {
  year: string;
  title: string;
  description: string;
}

export interface FlavorData {
  subject: string;
  A: number; // Intensity
  fullMark: number;
}

export interface WineFeature {
  title: string;
  value: string;
  description: string;
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: string;
}
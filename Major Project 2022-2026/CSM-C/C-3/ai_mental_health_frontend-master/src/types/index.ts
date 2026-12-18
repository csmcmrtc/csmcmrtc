export interface User {
  username: string;
  email: string;
  contact: string;
}

export interface AuthResponse {
  message: string;
  access_token: string;
  token_type: string;
  user: User;
}

export interface MoodEntry {
  mood: string;
  intensity: number;
  date: string;
  time: string;
  notes?: string;
}

export interface MoodHistoryResponse {
  total_entries: number;
  moods: MoodEntry[];
  average_intensity: number;
}

export interface Recommendations {
  music: string[];
  movies: string[];
  books: string[];
  activities: string[];
  exercises: string[];
  meditation: string[];
  food: string[];
  games: string[];
  resources: string[];
}

export interface RecommendationsResponse {
  mood: string;
  intensity: number;
  recommendations: Recommendations;
  tips: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string[];
}

export interface ChatResponse {
  reply: string;
  emotion_analysis: string;
}

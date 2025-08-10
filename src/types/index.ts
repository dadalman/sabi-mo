export interface User {
  id: string;
  username: string;
  email: string;
  coins: number;
  level: number;
  experience: number;
  avatar?: string;
}

export interface Card {
  id: string;
  question: string;
  answer: string;
  jumbled: string; // For game display
  category: string;
  difficulty: "easy" | "medium" | "hard";
  points: number;
  timeLimit: number;
}

export interface Deck {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  cards: Card[];
  totalCards: number;
  estimatedTime: number;
  coverImage?: string;
  isPremium: boolean;
  price: number | "free";
  creator: string;
  rating: number;
  downloads: number;
  createdAt: string;
  isOwned?: boolean;
}

export interface GameSession {
  id: string;
  deckId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  timeSpent: number;
  mode: "solo" | "multiplayer";
  status: "active" | "completed" | "paused";
}

export interface GameState {
  currentCardIndex: number;
  score: number;
  timeRemaining: number;
  isGameActive: boolean;
  isPaused: boolean;
  correctAnswers: number;
  totalQuestions: number;
}

export interface Theme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  accent: string;
  error: string;
  success: string;
  warning: string;
  border: string;
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

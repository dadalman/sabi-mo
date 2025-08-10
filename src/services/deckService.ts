import { Deck, Card } from "../types";
import { mockDecks, mockCards } from "../utils/dummyData";

export class DeckService {
  static async getAllDecks(): Promise<Deck[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockDecks;
  }

  static async getDeckById(id: string): Promise<Deck | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockDecks.find((deck) => deck.id === id) || null;
  }

  static async getDecksByCategory(category: string): Promise<Deck[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockDecks.filter((deck) => deck.category === category);
  }

  static async getDecksByDifficulty(difficulty: string): Promise<Deck[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockDecks.filter((deck) => deck.difficulty === difficulty);
  }

  static async searchDecks(query: string): Promise<Deck[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const lowercaseQuery = query.toLowerCase();
    return mockDecks.filter(
      (deck) =>
        deck.name.toLowerCase().includes(lowercaseQuery) ||
        deck.description.toLowerCase().includes(lowercaseQuery) ||
        deck.category.toLowerCase().includes(lowercaseQuery)
    );
  }

  static async getRandomDeck(): Promise<Deck> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const randomIndex = Math.floor(Math.random() * mockDecks.length);
    return mockDecks[randomIndex];
  }

  static async getCardsByDeckId(deckId: string): Promise<Card[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const deck = mockDecks.find((d) => d.id === deckId);
    return deck ? deck.cards : [];
  }
}

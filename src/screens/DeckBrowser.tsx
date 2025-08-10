import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type TabType = "featured" | "free" | "premium" | "trending" | "myDecks";

interface Deck {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  price: number | "free";
  isOwned: boolean;
  rating: number;
  cardCount: number;
}

const DeckBrowser: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("featured");

  // Mock data - replace with actual data from service
  const mockDecks: Deck[] = [
    {
      id: "1",
      title: "Basic Filipino Phrases",
      description: "Learn common Filipino expressions",
      coverImage: "https://via.placeholder.com/150",
      price: "free",
      isOwned: true,
      rating: 4.5,
      cardCount: 20,
    },
    {
      id: "2",
      title: "Advanced Tagalog",
      description: "Complex Filipino sentences and idioms",
      coverImage: "https://via.placeholder.com/150",
      price: 50,
      isOwned: false,
      rating: 4.8,
      cardCount: 30,
    },
    {
      id: "3",
      title: "Filipino Slang",
      description: "Modern Filipino street language",
      coverImage: "https://via.placeholder.com/150",
      price: 25,
      isOwned: false,
      rating: 4.2,
      cardCount: 15,
    },
  ];

  const tabs: { key: TabType; label: string }[] = [
    { key: "featured", label: "Featured" },
    { key: "free", label: "Free" },
    { key: "premium", label: "Premium" },
    { key: "trending", label: "Trending" },
    { key: "myDecks", label: "My Decks" },
  ];

  const renderDeckCard = ({ item }: { item: Deck }) => (
    <TouchableOpacity style={styles.deckCard}>
      <View style={styles.deckImageContainer}>
        <View style={styles.deckImage} />
      </View>
      <View style={styles.deckInfo}>
        <Text style={styles.deckTitle}>{item.title}</Text>
        <Text style={styles.deckDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.deckMeta}>
          <Text style={styles.cardCount}>{item.cardCount} cards</Text>
          <Text style={styles.rating}>★ {item.rating}</Text>
        </View>
        <View style={styles.deckActions}>
          {item.isOwned ? (
            <TouchableOpacity style={styles.playButton}>
              <Text style={styles.playButtonText}>Play</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.buyButton}>
              <Text style={styles.buyButtonText}>
                {item.price === "free" ? "Get Free" : `${item.price} coins`}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Browse Decks</Text>
      </View>

      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.activeTab]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.key && styles.activeTabText,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={mockDecks}
        renderItem={renderDeckCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.deckList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: 4,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#007AFF",
  },
  tabText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#007AFF",
    fontWeight: "600",
  },
  deckList: {
    padding: 20,
  },
  deckCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  deckImageContainer: {
    marginRight: 16,
  },
  deckImage: {
    width: 80,
    height: 80,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  deckInfo: {
    flex: 1,
  },
  deckTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  deckDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  deckMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  cardCount: {
    fontSize: 12,
    color: "#999",
  },
  rating: {
    fontSize: 12,
    color: "#FF9500",
    fontWeight: "500",
  },
  deckActions: {
    alignItems: "flex-end",
  },
  playButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  playButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  buyButton: {
    backgroundColor: "#34C759",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  buyButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default DeckBrowser;

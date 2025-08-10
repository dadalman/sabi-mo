import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface CreatorDeck {
  id: string;
  title: string;
  coverImage: string;
  cardCount: number;
  downloads: number;
  rating: number;
  earnings: number;
  status: "published" | "draft" | "pending";
}

const CreatorDashboard: React.FC = () => {
  // Mock data - replace with actual data from service
  const creatorDecks: CreatorDeck[] = [
    {
      id: "1",
      title: "Basic Filipino Phrases",
      coverImage: "https://via.placeholder.com/150",
      cardCount: 20,
      downloads: 1250,
      rating: 4.5,
      earnings: 125,
      status: "published",
    },
    {
      id: "2",
      title: "Advanced Tagalog",
      coverImage: "https://via.placeholder.com/150",
      cardCount: 30,
      downloads: 890,
      rating: 4.8,
      earnings: 89,
      status: "published",
    },
    {
      id: "3",
      title: "Filipino Slang",
      coverImage: "https://via.placeholder.com/150",
      cardCount: 15,
      downloads: 0,
      rating: 0,
      earnings: 0,
      status: "draft",
    },
  ];

  const totalEarnings = creatorDecks.reduce(
    (sum, deck) => sum + deck.earnings,
    0
  );
  const totalDownloads = creatorDecks.reduce(
    (sum, deck) => sum + deck.downloads,
    0
  );
  const publishedDecks = creatorDecks.filter(
    (deck) => deck.status === "published"
  ).length;

  const renderDeckCard = ({ item }: { item: CreatorDeck }) => (
    <TouchableOpacity style={styles.deckCard}>
      <Image source={{ uri: item.coverImage }} style={styles.deckCover} />
      <View style={styles.deckInfo}>
        <Text style={styles.deckTitle}>{item.title}</Text>
        <View style={styles.deckStats}>
          <Text style={styles.deckStat}>{item.cardCount} cards</Text>
          <Text style={styles.deckStat}>{item.downloads} downloads</Text>
        </View>
        <View style={styles.deckMeta}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) },
            ]}
          >
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
          {item.rating > 0 && (
            <Text style={styles.ratingText}>★ {item.rating}</Text>
          )}
        </View>
        <View style={styles.earningsContainer}>
          <Text style={styles.earningsLabel}>Earnings:</Text>
          <Text style={styles.earningsValue}>{item.earnings} coins</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "#34C759";
      case "draft":
        return "#FF9500";
      case "pending":
        return "#007AFF";
      default:
        return "#999";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Creator Dashboard</Text>
          <TouchableOpacity style={styles.createButton}>
            <Text style={styles.createButtonText}>Create New Deck</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.overviewSection}>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{totalEarnings}</Text>
            <Text style={styles.overviewLabel}>Total Earnings</Text>
          </View>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{totalDownloads}</Text>
            <Text style={styles.overviewLabel}>Total Downloads</Text>
          </View>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{publishedDecks}</Text>
            <Text style={styles.overviewLabel}>Published Decks</Text>
          </View>
        </View>

        <View style={styles.decksSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Decks</Text>
            <Text style={styles.deckCount}>{creatorDecks.length} decks</Text>
          </View>

          <FlatList
            data={creatorDecks}
            renderItem={renderDeckCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.deckList}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  createButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  createButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  overviewSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 4,
  },
  overviewValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 4,
  },
  overviewLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  decksSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
  deckCount: {
    fontSize: 14,
    color: "#666",
  },
  deckList: {
    gap: 16,
  },
  deckCard: {
    flexDirection: "row",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  deckCover: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  deckInfo: {
    flex: 1,
  },
  deckTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  deckStats: {
    flexDirection: "row",
    marginBottom: 8,
  },
  deckStat: {
    fontSize: 12,
    color: "#666",
    marginRight: 16,
  },
  deckMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  ratingText: {
    fontSize: 12,
    color: "#FF9500",
    fontWeight: "500",
  },
  earningsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  earningsLabel: {
    fontSize: 12,
    color: "#666",
    marginRight: 4,
  },
  earningsValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#34C759",
  },
});

export default CreatorDashboard;

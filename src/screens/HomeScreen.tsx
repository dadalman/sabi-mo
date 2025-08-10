import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCoins } from "../context/CoinContext";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DeckService } from "../services/deckService";
import { Deck } from "../types";
import { formatExperience } from "../utils/formatText";

const HomeScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { coins } = useCoins();
  const navigation = useNavigation();

  const [recentDecks, setRecentDecks] = useState<Deck[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadRecentDecks();
  }, []);

  const loadRecentDecks = async () => {
    setIsLoading(true);
    try {
      const decks = await DeckService.getAllDecks();
      setRecentDecks(decks.slice(0, 3)); // Show only 3 recent decks
    } catch (error) {
      console.log("Error loading recent decks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToDecks = () => {
    navigation.navigate("DeckBrowser" as never);
  };

  const goToGame = () => {
    navigation.navigate("Game" as never);
  };

  const goToProfile = () => {
    navigation.navigate("Profile" as never);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return theme.success;
      case "medium":
        return theme.warning;
      case "hard":
        return theme.error;
      default:
        return theme.textSecondary;
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={loadRecentDecks} />
      }
    >
      {/* Header with user info */}
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        style={styles.header}
      >
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={40} color="#FFFFFF" />
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.username}>{user?.username || "Player"}</Text>
            <Text style={styles.userLevel}>Level {user?.level || 1}</Text>
          </View>
          <TouchableOpacity onPress={goToProfile} style={styles.profileButton}>
            <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Ionicons name="star" size={24} color="#FFD700" />
            <Text style={styles.statValue}>
              {formatExperience(user?.experience || 0)}
            </Text>
            <Text style={styles.statLabel}>XP</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="star" size={24} color="#FFD700" />
            <Text style={styles.statValue}>{coins}</Text>
            <Text style={styles.statLabel}>Coins</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Quick Actions
        </Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.surface }]}
            onPress={goToGame}
          >
            <Ionicons name="play-circle" size={40} color={theme.primary} />
            <Text style={[styles.actionTitle, { color: theme.text }]}>
              Play Now
            </Text>
            <Text
              style={[styles.actionSubtitle, { color: theme.textSecondary }]}
            >
              Start a quick game
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.surface }]}
            onPress={goToDecks}
          >
            <Ionicons name="library" size={40} color={theme.secondary} />
            <Text style={[styles.actionTitle, { color: theme.text }]}>
              Browse Decks
            </Text>
            <Text
              style={[styles.actionSubtitle, { color: theme.textSecondary }]}
            >
              Choose your topic
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Decks */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Recent Decks
          </Text>
          <TouchableOpacity onPress={goToDecks}>
            <Text style={[styles.seeAllText, { color: theme.primary }]}>
              See All
            </Text>
          </TouchableOpacity>
        </View>

        {recentDecks.map((deck) => (
          <TouchableOpacity
            key={deck.id}
            style={[styles.deckCard, { backgroundColor: theme.surface }]}
            onPress={() => navigation.navigate("Game" as never)}
          >
            <View style={styles.deckInfo}>
              <Text style={[styles.deckName, { color: theme.text }]}>
                {deck.name}
              </Text>
              <Text
                style={[styles.deckDescription, { color: theme.textSecondary }]}
              >
                {deck.description}
              </Text>
              <View style={styles.deckMeta}>
                <View style={styles.deckMetaItem}>
                  <Ionicons
                    name="document-text"
                    size={16}
                    color={theme.textSecondary}
                  />
                  <Text
                    style={[
                      styles.deckMetaText,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {deck.totalCards} cards
                  </Text>
                </View>
                <View style={styles.deckMetaItem}>
                  <Ionicons name="time" size={16} color={theme.textSecondary} />
                  <Text
                    style={[
                      styles.deckMetaText,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {deck.estimatedTime} min
                  </Text>
                </View>
                <View style={styles.deckMetaItem}>
                  <View
                    style={[
                      styles.difficultyBadge,
                      { backgroundColor: getDifficultyColor(deck.difficulty) },
                    ]}
                  >
                    <Text style={styles.difficultyText}>
                      {deck.difficulty.charAt(0).toUpperCase() +
                        deck.difficulty.slice(1)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={24}
              color={theme.textSecondary}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Daily Challenge */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Daily Challenge
        </Text>
        <TouchableOpacity
          style={[styles.challengeCard, { backgroundColor: theme.surface }]}
          onPress={goToGame}
        >
          <LinearGradient
            colors={[theme.accent, theme.warning]}
            style={styles.challengeGradient}
          >
            <View style={styles.challengeContent}>
              <Ionicons name="trophy" size={40} color="#FFFFFF" />
              <Text style={styles.challengeTitle}>
                Complete Today's Challenge
              </Text>
              <Text style={styles.challengeSubtitle}>
                Earn bonus XP and coins!
              </Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Creator Panel */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Creator Panel
        </Text>
        <View style={styles.creatorActions}>
          <TouchableOpacity
            style={[styles.creatorCard, { backgroundColor: theme.surface }]}
            onPress={() => navigation.navigate("CreatorDashboard" as never)}
          >
            <Ionicons name="create" size={32} color={theme.primary} />
            <Text style={[styles.creatorTitle, { color: theme.text }]}>
              My Decks
            </Text>
            <Text
              style={[styles.creatorSubtitle, { color: theme.textSecondary }]}
            >
              Manage your creations
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.creatorCard, { backgroundColor: theme.surface }]}
            onPress={() => navigation.navigate("DeckBuilder" as never)}
          >
            <Ionicons name="add-circle" size={32} color={theme.secondary} />
            <Text style={[styles.creatorTitle, { color: theme.text }]}>
              Create New
            </Text>
            <Text
              style={[styles.creatorSubtitle, { color: theme.textSecondary }]}
            >
              Build a new deck
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  userDetails: {
    flex: 1,
  },
  username: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  userLevel: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.9,
  },
  profileButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.8,
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 16,
    fontWeight: "500",
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 4,
    textAlign: "center",
  },
  actionSubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  deckCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  deckInfo: {
    flex: 1,
  },
  deckName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  deckDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  deckMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  deckMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
  deckMetaText: {
    fontSize: 14,
    marginLeft: 4,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  challengeCard: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  challengeGradient: {
    padding: 24,
  },
  challengeContent: {
    alignItems: "center",
  },
  challengeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },
  challengeSubtitle: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.9,
    textAlign: "center",
  },
  creatorActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  creatorCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  creatorTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 4,
    textAlign: "center",
  },
  creatorSubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});

export default HomeScreen;

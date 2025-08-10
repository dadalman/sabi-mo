import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DeckService } from "../services/deckService";
import { Deck } from "../types";
import { formatDifficulty, formatCategory } from "../utils/formatText";

const DecksScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [decks, setDecks] = useState<Deck[]>([]);
  const [filteredDecks, setFilteredDecks] = useState<Deck[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");

  const categories = [
    "all",
    "Mixed",
    "Science",
    "Geography",
    "History",
    "Art",
    "Literature",
    "Mathematics",
  ];
  const difficulties = ["all", "easy", "medium", "hard"];

  useEffect(() => {
    loadDecks();
  }, []);

  useEffect(() => {
    filterDecks();
  }, [decks, searchQuery, selectedCategory, selectedDifficulty]);

  const loadDecks = async () => {
    setIsLoading(true);
    try {
      const allDecks = await DeckService.getAllDecks();
      setDecks(allDecks);
    } catch (error) {
      console.log("Error loading decks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterDecks = () => {
    let filtered = [...decks];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (deck) =>
          deck.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          deck.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          deck.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((deck) => deck.category === selectedCategory);
    }

    // Filter by difficulty
    if (selectedDifficulty !== "all") {
      filtered = filtered.filter(
        (deck) => deck.difficulty === selectedDifficulty
      );
    }

    setFilteredDecks(filtered);
  };

  const selectDeck = (deck: Deck) => {
    navigation.navigate("Game" as never);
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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Science":
        return "flask";
      case "Geography":
        return "earth";
      case "History":
        return "time";
      case "Art":
        return "brush";
      case "Literature":
        return "book";
      case "Mathematics":
        return "calculator";
      default:
        return "library";
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View
          style={[
            styles.searchInputContainer,
            { backgroundColor: theme.surface },
          ]}
        >
          <Ionicons
            name="search"
            size={20}
            color={theme.textSecondary}
            style={styles.searchIcon}
          />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search decks..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons
                name="close-circle"
                size={20}
                color={theme.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
      >
        <TouchableOpacity
          style={[
            styles.filterChip,
            {
              backgroundColor:
                selectedCategory === "all" ? theme.primary : theme.surface,
            },
          ]}
          onPress={() => setSelectedCategory("all")}
        >
          <Text
            style={[
              styles.filterChipText,
              {
                color: selectedCategory === "all" ? "#FFFFFF" : theme.text,
              },
            ]}
          >
            All Categories
          </Text>
        </TouchableOpacity>

        {categories.slice(1).map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterChip,
              {
                backgroundColor:
                  selectedCategory === category ? theme.primary : theme.surface,
              },
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.filterChipText,
                {
                  color: selectedCategory === category ? "#FFFFFF" : theme.text,
                },
              ]}
            >
              {formatCategory(category)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
      >
        <TouchableOpacity
          style={[
            styles.filterChip,
            {
              backgroundColor:
                selectedDifficulty === "all" ? theme.primary : theme.surface,
            },
          ]}
          onPress={() => setSelectedDifficulty("all")}
        >
          <Text
            style={[
              styles.filterChipText,
              {
                color: selectedDifficulty === "all" ? "#FFFFFF" : theme.text,
              },
            ]}
          >
            All Levels
          </Text>
        </TouchableOpacity>

        {difficulties.slice(1).map((difficulty) => (
          <TouchableOpacity
            key={difficulty}
            style={[
              styles.filterChip,
              {
                backgroundColor:
                  selectedDifficulty === difficulty
                    ? theme.primary
                    : theme.surface,
              },
            ]}
            onPress={() => setSelectedDifficulty(difficulty)}
          >
            <Text
              style={[
                styles.filterChipText,
                {
                  color:
                    selectedDifficulty === difficulty ? "#FFFFFF" : theme.text,
                },
              ]}
            >
              {formatDifficulty(difficulty)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Decks List */}
      <ScrollView
        style={styles.decksContainer}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={loadDecks} />
        }
      >
        {filteredDecks.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="search" size={60} color={theme.textSecondary} />
            <Text style={[styles.emptyStateTitle, { color: theme.text }]}>
              No decks found
            </Text>
            <Text
              style={[
                styles.emptyStateSubtitle,
                { color: theme.textSecondary },
              ]}
            >
              Try adjusting your search or filters
            </Text>
          </View>
        ) : (
          filteredDecks.map((deck) => (
            <TouchableOpacity
              key={deck.id}
              style={[styles.deckCard, { backgroundColor: theme.surface }]}
              onPress={() => selectDeck(deck)}
            >
              <View style={styles.deckHeader}>
                <View style={styles.deckIconContainer}>
                  <Ionicons
                    name={getCategoryIcon(deck.category) as any}
                    size={32}
                    color={theme.primary}
                  />
                </View>
                <View style={styles.deckInfo}>
                  <Text style={[styles.deckName, { color: theme.text }]}>
                    {deck.name}
                  </Text>
                  <Text
                    style={[
                      styles.deckCategory,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {deck.category}
                  </Text>
                </View>
                <View
                  style={[
                    styles.difficultyBadge,
                    { backgroundColor: getDifficultyColor(deck.difficulty) },
                  ]}
                >
                  <Text style={styles.difficultyText}>
                    {formatDifficulty(deck.difficulty)}
                  </Text>
                </View>
              </View>

              <Text
                style={[styles.deckDescription, { color: theme.textSecondary }]}
              >
                {deck.description}
              </Text>

              <View style={styles.deckStats}>
                <View style={styles.deckStat}>
                  <Ionicons
                    name="document-text"
                    size={16}
                    color={theme.textSecondary}
                  />
                  <Text
                    style={[
                      styles.deckStatText,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {deck.totalCards} cards
                  </Text>
                </View>
                <View style={styles.deckStat}>
                  <Ionicons name="time" size={16} color={theme.textSecondary} />
                  <Text
                    style={[
                      styles.deckStatText,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {deck.estimatedTime} min
                  </Text>
                </View>
                <View style={styles.deckStat}>
                  <Ionicons name="star" size={16} color={theme.textSecondary} />
                  <Text
                    style={[
                      styles.deckStatText,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {deck.cards.reduce((acc, card) => acc + card.points, 0)} pts
                  </Text>
                </View>
              </View>

              <View style={styles.deckActions}>
                <TouchableOpacity
                  style={[
                    styles.playButton,
                    { backgroundColor: theme.primary },
                  ]}
                  onPress={() => selectDeck(deck)}
                >
                  <Ionicons name="play" size={20} color="#FFFFFF" />
                  <Text style={styles.playButtonText}>Play Now</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "transparent",
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 16,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: "500",
  },
  decksContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  deckCard: {
    padding: 20,
    borderRadius: 16,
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
  deckHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  deckIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  deckInfo: {
    flex: 1,
  },
  deckName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  deckCategory: {
    fontSize: 14,
    fontWeight: "500",
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  deckDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  deckStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  deckStat: {
    flexDirection: "row",
    alignItems: "center",
  },
  deckStatText: {
    fontSize: 14,
    marginLeft: 6,
  },
  deckActions: {
    alignItems: "center",
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 120,
    justifyContent: "center",
  },
  playButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
});

export default DecksScreen;

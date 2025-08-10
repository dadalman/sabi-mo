import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  FlatList,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DeckService } from "../services/deckService";
import { Deck } from "../types";
import DeckPreview from "../components/DeckPreview";
import CoinCounter from "../components/CoinCounter";

const Marketplace: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [decks, setDecks] = useState<Deck[]>([]);
  const [filteredDecks, setFilteredDecks] = useState<Deck[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [selectedRating, setSelectedRating] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("popular");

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

  const priceRanges = [
    { key: "all", label: "All Prices" },
    { key: "free", label: "Free" },
    { key: "low", label: "1-50 coins" },
    { key: "medium", label: "51-100 coins" },
    { key: "high", label: "100+ coins" },
  ];

  const ratings = [
    { key: "all", label: "All Ratings" },
    { key: "5", label: "5★" },
    { key: "4", label: "4★+" },
    { key: "3", label: "3★+" },
  ];

  const sortOptions = [
    { key: "popular", label: "Most Popular" },
    { key: "newest", label: "Newest" },
    { key: "rating", label: "Highest Rated" },
    { key: "price", label: "Price: Low to High" },
  ];

  useEffect(() => {
    loadMarketplaceDecks();
  }, []);

  useEffect(() => {
    filterAndSortDecks();
  }, [
    decks,
    searchQuery,
    selectedCategory,
    selectedPriceRange,
    selectedRating,
    sortBy,
  ]);

  const loadMarketplaceDecks = async () => {
    setIsLoading(true);
    try {
      const marketplaceDecks = await DeckService.getMarketplaceDecks();
      setDecks(marketplaceDecks);
    } catch (error) {
      console.log("Error loading marketplace decks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSortDecks = () => {
    let filtered = [...decks];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (deck) =>
          deck.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          deck.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          deck.creator.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((deck) => deck.category === selectedCategory);
    }

    // Filter by price range
    if (selectedPriceRange !== "all") {
      filtered = filtered.filter((deck) => {
        switch (selectedPriceRange) {
          case "free":
            return !deck.isPremium;
          case "low":
            return deck.isPremium && deck.price <= 50;
          case "medium":
            return deck.isPremium && deck.price > 50 && deck.price <= 100;
          case "high":
            return deck.isPremium && deck.price > 100;
          default:
            return true;
        }
      });
    }

    // Filter by rating
    if (selectedRating !== "all") {
      const minRating = parseInt(selectedRating);
      filtered = filtered.filter((deck) => deck.rating >= minRating);
    }

    // Sort decks
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.downloads - a.downloads;
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "rating":
          return b.rating - a.rating;
        case "price":
          if (!a.isPremium && !b.isPremium) return 0;
          if (!a.isPremium) return -1;
          if (!b.isPremium) return 1;
          return a.price - b.price;
        default:
          return 0;
      }
    });

    setFilteredDecks(filtered);
  };

  const handleDeckPress = (deck: Deck) => {
    if (deck.isPremium && !deck.isOwned) {
      // Show purchase modal or navigate to purchase screen
      navigation.navigate("CoinStore" as never);
    } else {
      navigation.navigate("Game" as never);
    }
  };

  const renderFilterChip = (
    options: Array<{ key: string; label: string }>,
    selectedValue: string,
    onSelect: (value: string) => void,
    title: string
  ) => (
    <View style={styles.filterSection}>
      <Text style={[styles.filterTitle, { color: theme.text }]}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
      >
        {options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.filterChip,
              {
                backgroundColor:
                  selectedValue === option.key ? theme.primary : theme.surface,
              },
            ]}
            onPress={() => onSelect(option.key)}
          >
            <Text
              style={[
                styles.filterChipText,
                {
                  color: selectedValue === option.key ? "#FFFFFF" : theme.text,
                },
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderDeckItem = ({ item }: { item: Deck }) => (
    <DeckPreview
      deck={item}
      onPress={handleDeckPress}
      showPlayButton={!item.isPremium || item.isOwned}
      showPrice={true}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={[styles.title, { color: theme.text }]}>Marketplace</Text>
          <CoinCounter size="small" />
        </View>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Discover amazing decks from creators
        </Text>
      </View>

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
            placeholder="Search decks, creators..."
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
      {renderFilterChip(
        categories.slice(1).map((cat) => ({ key: cat, label: cat })),
        selectedCategory,
        setSelectedCategory,
        "Categories"
      )}
      {renderFilterChip(
        priceRanges,
        selectedPriceRange,
        setSelectedPriceRange,
        "Price Range"
      )}
      {renderFilterChip(ratings, selectedRating, setSelectedRating, "Rating")}
      {renderFilterChip(sortOptions, sortBy, setSortBy, "Sort By")}

      {/* Decks List */}
      <FlatList
        data={filteredDecks}
        renderItem={renderDeckItem}
        keyExtractor={(item) => item.id}
        style={styles.decksList}
        contentContainerStyle={styles.decksListContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={loadMarketplaceDecks}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="storefront" size={60} color={theme.textSecondary} />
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
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 15,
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
  filterSection: {
    marginBottom: 15,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  filtersContainer: {
    paddingHorizontal: 20,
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
  decksList: {
    flex: 1,
  },
  decksListContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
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

export default Marketplace;

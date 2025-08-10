import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Deck } from "../types";

interface DeckPreviewProps {
  deck: Deck;
  onPress: (deck: Deck) => void;
  showPlayButton?: boolean;
  showPrice?: boolean;
  compact?: boolean;
}

const { width } = Dimensions.get("window");

const DeckPreview: React.FC<DeckPreviewProps> = ({
  deck,
  onPress,
  showPlayButton = true,
  showPrice = true,
  compact = false,
}) => {
  const { theme } = useTheme();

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

  const formatDifficulty = (difficulty: string) => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  };

  const formatCategory = (category: string) => {
    return category;
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: theme.surface },
        compact && styles.compactContainer,
      ]}
      onPress={() => onPress(deck)}
      activeOpacity={0.8}
    >
      {/* Cover Image */}
      <View style={styles.coverContainer}>
        {deck.coverImage ? (
          <Image source={{ uri: deck.coverImage }} style={styles.coverImage} />
        ) : (
          <View
            style={[
              styles.placeholderCover,
              { backgroundColor: theme.primary },
            ]}
          >
            <Ionicons
              name={getCategoryIcon(deck.category) as any}
              size={compact ? 24 : 32}
              color="#FFFFFF"
            />
          </View>
        )}

        {/* Difficulty Badge */}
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

        {/* Premium Badge */}
        {deck.isPremium && (
          <View
            style={[styles.premiumBadge, { backgroundColor: theme.warning }]}
          >
            <Ionicons name="star" size={12} color="#FFFFFF" />
            <Text style={styles.premiumText}>PREMIUM</Text>
          </View>
        )}
      </View>

      {/* Deck Info */}
      <View style={styles.infoContainer}>
        <Text
          style={[
            styles.deckName,
            { color: theme.text },
            compact && styles.compactDeckName,
          ]}
          numberOfLines={compact ? 1 : 2}
        >
          {deck.name}
        </Text>

        <Text
          style={[
            styles.deckCategory,
            { color: theme.textSecondary },
            compact && styles.compactDeckCategory,
          ]}
          numberOfLines={1}
        >
          {formatCategory(deck.category)}
        </Text>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Ionicons
              name="document-text"
              size={compact ? 12 : 14}
              color={theme.textSecondary}
            />
            <Text
              style={[
                styles.statText,
                { color: theme.textSecondary },
                compact && styles.compactStatText,
              ]}
            >
              {deck.totalCards}
            </Text>
          </View>

          <View style={styles.stat}>
            <Ionicons
              name="time"
              size={compact ? 12 : 14}
              color={theme.textSecondary}
            />
            <Text
              style={[
                styles.statText,
                { color: theme.textSecondary },
                compact && styles.compactStatText,
              ]}
            >
              {deck.estimatedTime}m
            </Text>
          </View>

          {showPrice && (
            <View style={styles.stat}>
              <Ionicons
                name="star"
                size={compact ? 12 : 14}
                color={theme.textSecondary}
              />
              <Text
                style={[
                  styles.statText,
                  { color: theme.textSecondary },
                  compact && styles.compactStatText,
                ]}
              >
                {deck.cards.reduce((acc, card) => acc + card.points, 0)} pts
              </Text>
            </View>
          )}
        </View>

        {/* Price or Play Button */}
        {showPrice && deck.isPremium ? (
          <View style={styles.priceContainer}>
            <Text style={[styles.priceText, { color: theme.primary }]}>
              {deck.price} coins
            </Text>
          </View>
        ) : showPlayButton ? (
          <TouchableOpacity
            style={[styles.playButton, { backgroundColor: theme.primary }]}
            onPress={() => onPress(deck)}
          >
            <Ionicons name="play" size={16} color="#FFFFFF" />
            <Text style={styles.playButtonText}>Play</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  compactContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  coverContainer: {
    position: "relative",
  },
  coverImage: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
  },
  placeholderCover: {
    width: "100%",
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },
  difficultyBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  premiumBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  premiumText: {
    fontSize: 8,
    fontWeight: "700",
    color: "#FFFFFF",
    marginLeft: 2,
  },
  infoContainer: {
    padding: 16,
  },
  deckName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
    lineHeight: 22,
  },
  compactDeckName: {
    fontSize: 16,
    marginBottom: 2,
    flex: 1,
  },
  deckCategory: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 12,
  },
  compactDeckCategory: {
    fontSize: 12,
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: "500",
  },
  compactStatText: {
    fontSize: 11,
  },
  priceContainer: {
    alignItems: "center",
  },
  priceText: {
    fontSize: 16,
    fontWeight: "600",
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  playButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
});

export default DeckPreview;

import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface GameResults {
  correct: number;
  wrong: number;
  skipped: number;
  missed: number;
  score: number;
  bestStreak: number;
  totalCards: number;
  accuracy: number;
}

interface ResultsProps {
  results: GameResults;
  onReplay: () => void;
  onTryNewDeck: () => void;
  onShare: () => void;
}

const Results: React.FC<ResultsProps> = ({
  results,
  onReplay,
  onTryNewDeck,
  onShare,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate in the results
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Trigger confetti for high scores (≥70%)
    if (results.accuracy >= 70) {
      setTimeout(() => {
        Animated.timing(confettiAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start();
      }, 500);
    }
  }, []);

  const getScoreMessage = () => {
    if (results.accuracy >= 90)
      return "Amazing! You're a Filipino language master! 🇵🇭";
    if (results.accuracy >= 80)
      return "Excellent! Great job understanding Filipino! 👏";
    if (results.accuracy >= 70)
      return "Good work! You're getting the hang of it! 💪";
    if (results.accuracy >= 60)
      return "Not bad! Keep practicing to improve! 📚";
    return "Keep practicing! You'll get better with time! 💪";
  };

  const getScoreColor = () => {
    if (results.accuracy >= 80) return "#34C759";
    if (results.accuracy >= 60) return "#FF9500";
    return "#FF3B30";
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Game Results</Text>
            <Text style={styles.subtitle}>{getScoreMessage()}</Text>
          </View>

          <View style={styles.scoreCard}>
            <View style={styles.mainScore}>
              <Text style={styles.scoreLabel}>Final Score</Text>
              <Text style={[styles.scoreValue, { color: getScoreColor() }]}>
                {results.score}
              </Text>
            </View>

            <View style={styles.accuracyContainer}>
              <Text style={styles.accuracyLabel}>Accuracy</Text>
              <Text style={[styles.accuracyValue, { color: getScoreColor() }]}>
                {results.accuracy}%
              </Text>
            </View>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{results.correct}</Text>
                <Text style={styles.statLabel}>Correct</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{results.wrong}</Text>
                <Text style={styles.statLabel}>Wrong</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{results.skipped}</Text>
                <Text style={styles.statLabel}>Skipped</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{results.missed}</Text>
                <Text style={styles.statLabel}>Missed</Text>
              </View>
            </View>

            <View style={styles.additionalStats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{results.bestStreak}</Text>
                <Text style={styles.statLabel}>Best Streak</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{results.totalCards}</Text>
                <Text style={styles.statLabel}>Total Cards</Text>
              </View>
            </View>
          </View>

          {results.accuracy >= 70 && (
            <Animated.View
              style={[
                styles.confettiContainer,
                {
                  opacity: confettiAnim,
                  transform: [{ scale: confettiAnim }],
                },
              ]}
            >
              <Text style={styles.confettiText}>🎉 🎊 🎈</Text>
              <Text style={styles.confettiMessage}>Congratulations!</Text>
            </Animated.View>
          )}

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.primaryButton} onPress={onReplay}>
              <Text style={styles.primaryButtonText}>Play Again</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={onTryNewDeck}
            >
              <Text style={styles.secondaryButtonText}>Try New Deck</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.shareButton} onPress={onShare}>
              <Text style={styles.shareButtonText}>Share Results</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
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
    flexGrow: 1,
    padding: 20,
  },
  content: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
  },
  scoreCard: {
    backgroundColor: "#f8f9fa",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  mainScore: {
    alignItems: "center",
    marginBottom: 20,
  },
  scoreLabel: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: "bold",
  },
  accuracyContainer: {
    alignItems: "center",
  },
  accuracyLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  accuracyValue: {
    fontSize: 24,
    fontWeight: "600",
  },
  statsContainer: {
    backgroundColor: "#f8f9fa",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  additionalStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 20,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  confettiContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  confettiText: {
    fontSize: 32,
    marginBottom: 8,
  },
  confettiMessage: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF9500",
  },
  actionButtons: {
    gap: 16,
  },
  primaryButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#34C759",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  shareButton: {
    backgroundColor: "#FF9500",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  shareButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default Results;

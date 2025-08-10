import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "../types";

interface CardItemProps {
  card: Card;
  onCorrect: () => void;
  onWrong: () => void;
  onSkip: () => void;
  onHint: (type: string) => void;
  onReveal: () => void;
  isRevealed: boolean;
  timeRemaining: number;
  totalTime: number;
}

const { width } = Dimensions.get("window");

const CardItem: React.FC<CardItemProps> = ({
  card,
  onCorrect,
  onWrong,
  onSkip,
  onHint,
  onReveal,
  isRevealed,
  timeRemaining,
  totalTime,
}) => {
  const { theme } = useTheme();
  const [flipAnimation] = useState(new Animated.Value(0));
  const [showAnswer, setShowAnswer] = useState(false);

  const flipCard = () => {
    Animated.spring(flipAnimation, {
      toValue: showAnswer ? 0 : 1,
      useNativeDriver: true,
      tension: 10,
      friction: 8,
    }).start();
    setShowAnswer(!showAnswer);
  };

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ["180deg", "360deg"],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  const progressPercentage = (timeRemaining / totalTime) * 100;

  return (
    <View style={styles.container}>
      {/* Timer Bar */}
      <View style={styles.timerContainer}>
        <View style={[styles.timerBar, { backgroundColor: theme.surface }]}>
          <View
            style={[
              styles.timerProgress,
              {
                backgroundColor:
                  progressPercentage > 30 ? theme.success : theme.error,
                width: `${progressPercentage}%`,
              },
            ]}
          />
        </View>
        <Text style={[styles.timerText, { color: theme.text }]}>
          {Math.ceil(timeRemaining)}s
        </Text>
      </View>

      {/* Card Container */}
      <View style={styles.cardContainer}>
        {/* Front of Card (Jumbled Text) */}
        <Animated.View
          style={[
            styles.cardSide,
            styles.cardFront,
            { backgroundColor: theme.surface },
            frontAnimatedStyle,
            { display: showAnswer ? "none" : "flex" },
          ]}
        >
          <View style={styles.cardContent}>
            <Text style={[styles.jumbledText, { color: theme.text }]}>
              {card.jumbled}
            </Text>
            <Text style={[styles.hintText, { color: theme.textSecondary }]}>
              Tap to reveal answer
            </Text>
          </View>
        </Animated.View>

        {/* Back of Card (Answer) */}
        <Animated.View
          style={[
            styles.cardSide,
            styles.cardBack,
            { backgroundColor: theme.surface },
            backAnimatedStyle,
            { display: showAnswer ? "flex" : "none" },
          ]}
        >
          <View style={styles.cardContent}>
            <Text style={[styles.answerText, { color: theme.text }]}>
              {card.answer}
            </Text>
            <Text style={[styles.hintText, { color: theme.textSecondary }]}>
              Did you get it right?
            </Text>
          </View>
        </Animated.View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        {!isRevealed ? (
          <>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.warning }]}
              onPress={() => onHint("length")}
            >
              <Ionicons name="information-circle" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Length</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.primary }]}
              onPress={() => onHint("firstLetters")}
            >
              <Ionicons name="text" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>First Letters</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                { backgroundColor: theme.secondary },
              ]}
              onPress={() => onHint("revealWord")}
            >
              <Ionicons name="eye" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Reveal Word</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.error }]}
              onPress={onSkip}
            >
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Skip</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.revealButton, { backgroundColor: theme.primary }]}
              onPress={onReveal}
            >
              <Ionicons name="eye-off" size={20} color="#FFFFFF" />
              <Text style={styles.revealButtonText}>Reveal Answer</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.resultButton, { backgroundColor: theme.success }]}
              onPress={onCorrect}
            >
              <Ionicons name="checkmark" size={24} color="#FFFFFF" />
              <Text style={styles.resultButtonText}>Correct!</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.resultButton, { backgroundColor: theme.error }]}
              onPress={onWrong}
            >
              <Ionicons name="close" size={24} color="#FFFFFF" />
              <Text style={styles.resultButtonText}>Wrong</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Flip Card Button */}
      {isRevealed && (
        <TouchableOpacity
          style={[styles.flipButton, { backgroundColor: theme.surface }]}
          onPress={flipCard}
        >
          <Ionicons name="refresh" size={20} color={theme.primary} />
          <Text style={[styles.flipButtonText, { color: theme.primary }]}>
            Flip Card
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  timerContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  timerBar: {
    width: width - 80,
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  timerProgress: {
    height: "100%",
    borderRadius: 4,
  },
  timerText: {
    fontSize: 18,
    fontWeight: "600",
  },
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  cardSide: {
    width: width - 80,
    minHeight: 200,
    borderRadius: 20,
    padding: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  cardFront: {
    backfaceVisibility: "hidden",
  },
  cardBack: {
    backfaceVisibility: "hidden",
  },
  cardContent: {
    alignItems: "center",
  },
  jumbledText: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 20,
  },
  answerText: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 30,
    marginBottom: 20,
  },
  hintText: {
    fontSize: 16,
    textAlign: "center",
    fontStyle: "italic",
  },
  actionButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 25,
    minWidth: 100,
    justifyContent: "center",
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
  revealButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 25,
    minWidth: 150,
    justifyContent: "center",
    marginTop: 10,
  },
  revealButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  resultButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  resultButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    minWidth: 120,
    justifyContent: "center",
  },
  resultButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
  },
  flipButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: "center",
  },
  flipButtonText: {
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 8,
  },
});

export default CardItem;

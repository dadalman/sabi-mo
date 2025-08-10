import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useCoins } from "../context/CoinContext";
import { useTheme } from "../context/ThemeContext";

interface Card {
  id: string;
  jumbled: string;
  answer: string;
}

interface GameState {
  currentCardIndex: number;
  timeRemaining: number;
  score: number;
  streak: number;
  correct: number;
  wrong: number;
  skipped: number;
  missed: number;
  gameStatus: "idle" | "loading" | "inCard" | "revealed" | "finished";
}

const Game: React.FC = () => {
  const navigation = useNavigation();
  const { coins, spendCoins } = useCoins();
  const { theme } = useTheme();

  const [gameState, setGameState] = useState<GameState>({
    currentCardIndex: 0,
    timeRemaining: 30,
    score: 0,
    streak: 0,
    correct: 0,
    wrong: 0,
    skipped: 0,
    missed: 0,
    gameStatus: "idle",
  });

  const [isRevealed, setIsRevealed] = useState(false);
  const [userAnswer, setUserAnswer] = useState<"correct" | "wrong" | null>(
    null
  );
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Mock data - replace with actual data from service
  const mockCards: Card[] = [
    {
      id: "1",
      jumbled: "Mah Sah Rahp Bah Ang Ah Sah Wah Koh?",
      answer: "Masarap ba ang asawa ko?",
    },
    {
      id: "2",
      jumbled: "Hen Dee Ah Koh See Seh Leen",
      answer: "Hindi ako si Celine",
    },
    {
      id: "3",
      jumbled: "Ung Hen Dee Lou Meeng On Sah Peen Ang Gah Lehng Ahn",
      answer: "Ang hindi lumingon sa pinanggalingan",
    },
    {
      id: "4",
      jumbled: "Hindi Mah Kah Kah Rah Teeng Sah Pah Roh Roh Oh Nahn",
      answer: "Hindi makakarating sa paroroonan",
    },
    {
      id: "5",
      jumbled: "Dah Kah Nah Bah Lahng Bah Hay Kah",
      answer: "Daga na ba lang bahay ka?",
    },
  ];

  const currentCard = mockCards[gameState.currentCardIndex];

  useEffect(() => {
    if (gameState.gameStatus === "inCard") {
      startTimer();
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [gameState.gameStatus]);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setGameState((prev) => {
        if (prev.timeRemaining <= 1) {
          handleTimeout();
          return prev;
        }
        return {
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
        };
      });
    }, 1000);
  };

  const handleTimeout = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setGameState((prev) => ({
      ...prev,
      missed: prev.missed + 1,
      score: prev.score - 2,
      streak: 0,
    }));

    setTimeout(() => {
      nextCard();
    }, 1000);
  };

  const startGame = () => {
    setGameState((prev) => ({
      ...prev,
      gameStatus: "inCard",
      timeRemaining: 30,
    }));
  };

  const handleHint = (type: "length" | "firstLetters" | "revealWord") => {
    let cost = 0;
    let hintMessage = "";

    switch (type) {
      case "length":
        cost = 1;
        hintMessage = `The answer has ${currentCard.answer.length} characters`;
        break;
      case "firstLetters":
        cost = 2;
        const firstLetters = currentCard.answer
          .split(" ")
          .map((word) => word[0])
          .join("");
        hintMessage = `First letters: ${firstLetters}`;
        break;
      case "revealWord":
        cost = 3;
        hintMessage = "Revealing one word...";
        break;
    }

    if (coins < cost) {
      Alert.alert("Not enough coins", `You need ${cost} coins for this hint.`);
      return;
    }

    // Spend coins and show hint
    spendCoins(cost);
    Alert.alert("Hint", hintMessage);

    setGameState((prev) => ({
      ...prev,
      score: prev.score - cost,
    }));
  };

  const handleSkip = () => {
    const skipCost = 2;

    if (coins < skipCost) {
      Alert.alert("Not enough coins", `You need ${skipCost} coins to skip.`);
      return;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Spend coins for skipping
    spendCoins(skipCost);

    setGameState((prev) => ({
      ...prev,
      skipped: prev.skipped + 1,
      score: prev.score - 2,
      streak: 0,
    }));
    nextCard();
  };

  const handleReveal = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsRevealed(true);
    setGameState((prev) => ({
      ...prev,
      gameStatus: "revealed",
    }));
  };

  const handleAnswer = (isCorrect: boolean) => {
    setUserAnswer(isCorrect ? "correct" : "wrong");

    const timeBonus = Math.floor(gameState.timeRemaining / 5);
    const streakBonus = isCorrect
      ? gameState.streak > 0
        ? gameState.streak + 1
        : 0
      : 0;
    const baseScore = isCorrect ? 10 : 0;
    const totalScore = baseScore + timeBonus + streakBonus;

    setGameState((prev) => ({
      ...prev,
      score: prev.score + totalScore,
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      streak: isCorrect ? prev.streak + 1 : 0,
    }));

    setTimeout(() => {
      nextCard();
    }, 1500);
  };

  const nextCard = () => {
    if (gameState.currentCardIndex >= mockCards.length - 1) {
      endGame();
    } else {
      setGameState((prev) => ({
        ...prev,
        currentCardIndex: prev.currentCardIndex + 1,
        timeRemaining: 30,
        gameStatus: "inCard",
      }));
      setIsRevealed(false);
      setUserAnswer(null);
      startTimer();
    }
  };

  const endGame = () => {
    setGameState((prev) => ({
      ...prev,
      gameStatus: "finished",
    }));

    // Calculate final results
    const totalCards = mockCards.length;
    const accuracy = Math.round((gameState.correct / totalCards) * 100);

    const results = {
      correct: gameState.correct,
      wrong: gameState.wrong,
      skipped: gameState.skipped,
      missed: gameState.missed,
      score: gameState.score,
      bestStreak: gameState.streak,
      totalCards,
      accuracy,
    };

    // Navigate to results screen
    (navigation as any).navigate("Results", { results });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (gameState.gameStatus === "idle") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>Sabi Mo?</Text>
          <Text style={styles.subtitle}>Ready to play?</Text>
          <TouchableOpacity style={styles.startButton} onPress={startGame}>
            <Text style={styles.startButtonText}>Start Game</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (gameState.gameStatus === "finished") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>Game Complete!</Text>
          <Text style={styles.scoreText}>Final Score: {gameState.score}</Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() =>
              setGameState((prev) => ({ ...prev, gameStatus: "idle" }))
            }
          >
            <Text style={styles.startButtonText}>Play Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            {gameState.currentCardIndex + 1} / {mockCards.length}
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${
                    ((gameState.currentCardIndex + 1) / mockCards.length) * 100
                  }%`,
                },
              ]}
            />
          </View>
        </View>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>Score: {gameState.score}</Text>
          <Text style={styles.streakText}>Streak: {gameState.streak}</Text>
          <Text style={styles.coinText}>🪙 {coins}</Text>
        </View>
      </View>

      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>
          {formatTime(gameState.timeRemaining)}
        </Text>
        <View style={styles.timerBar}>
          <View
            style={[
              styles.timerFill,
              { width: `${(gameState.timeRemaining / 30) * 100}%` },
            ]}
          />
        </View>
      </View>

      <View style={styles.cardContainer}>
        <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
          <Text style={styles.jumbledText}>{currentCard.jumbled}</Text>
          {isRevealed && (
            <View style={styles.answerContainer}>
              <Text style={styles.answerLabel}>Answer:</Text>
              <Text style={styles.answerText}>{currentCard.answer}</Text>
            </View>
          )}
        </Animated.View>
      </View>

      {!isRevealed ? (
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.hintButton}
            onPress={() => handleHint("length")}
          >
            <Text style={styles.hintButtonText}>Length (-1🪙)</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hintButton}
            onPress={() => handleHint("firstLetters")}
          >
            <Text style={styles.hintButtonText}>First Letters (-2🪙)</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hintButton}
            onPress={() => handleHint("revealWord")}
          >
            <Text style={styles.hintButtonText}>Reveal Word (-3🪙)</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.answerButtons}>
          <TouchableOpacity
            style={[styles.answerButton, styles.correctButton]}
            onPress={() => handleAnswer(true)}
          >
            <Text style={styles.answerButtonText}>✓ Correct</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.answerButton, styles.wrongButton]}
            onPress={() => handleAnswer(false)}
          >
            <Text style={styles.answerButtonText}>✗ Wrong</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>Skip (-2🪙)</Text>
        </TouchableOpacity>
        {!isRevealed && (
          <TouchableOpacity style={styles.revealButton} onPress={handleReveal}>
            <Text style={styles.revealButtonText}>Reveal Answer</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 32,
  },
  startButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  progressContainer: {
    flex: 1,
  },
  progressText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: "#eee",
    borderRadius: 2,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#007AFF",
    borderRadius: 2,
  },
  scoreContainer: {
    alignItems: "flex-end",
  },
  scoreText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  streakText: {
    fontSize: 14,
    color: "#FF9500",
  },
  coinText: {
    fontSize: 14,
    color: "#FFD700",
    fontWeight: "600",
  },
  timerContainer: {
    alignItems: "center",
    padding: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 16,
  },
  timerBar: {
    width: "80%",
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 4,
  },
  timerFill: {
    height: "100%",
    backgroundColor: "#007AFF",
    borderRadius: 4,
  },
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#f8f9fa",
    borderRadius: 16,
    padding: 32,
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
  jumbledText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    lineHeight: 32,
  },
  answerContainer: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    alignItems: "center",
  },
  answerLabel: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  answerText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#007AFF",
    textAlign: "center",
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  hintButton: {
    backgroundColor: "#FF9500",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  hintButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  answerButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  answerButton: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 25,
    minWidth: 120,
    alignItems: "center",
  },
  correctButton: {
    backgroundColor: "#34C759",
  },
  wrongButton: {
    backgroundColor: "#FF3B30",
  },
  answerButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  skipButton: {
    backgroundColor: "#FF9500",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  skipButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  revealButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  revealButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default Game;

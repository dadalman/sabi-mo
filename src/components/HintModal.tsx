import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Animated,
  Dimensions,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "../types";

interface HintModalProps {
  visible: boolean;
  card: Card;
  hintType: string;
  onClose: () => void;
  onUseHint: (type: string) => void;
  coinsAvailable: number;
}

const { width, height } = Dimensions.get("window");

const HintModal: React.FC<HintModalProps> = ({
  visible,
  card,
  hintType,
  onClose,
  onUseHint,
  coinsAvailable,
}) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, slideAnim, fadeAnim]);

  const getHintInfo = (type: string) => {
    switch (type) {
      case "length":
        return {
          title: "Word Length Hint",
          description: "Shows how many words are in the answer",
          cost: 1,
          icon: "information-circle",
          hint: `${card.answer.split(" ").length} words`,
        };
      case "firstLetters":
        return {
          title: "First Letters Hint",
          description: "Shows the first letter of each word",
          cost: 2,
          icon: "text",
          hint: card.answer
            .split(" ")
            .map((word) => word.charAt(0))
            .join(" "),
        };
      case "revealWord":
        return {
          title: "Reveal Word Hint",
          description: "Reveals one random word from the answer",
          cost: 3,
          icon: "eye",
          hint: getRandomWord(card.answer),
        };
      default:
        return {
          title: "Hint",
          description: "Get help with this card",
          cost: 1,
          icon: "help-circle",
          hint: "No hint available",
        };
    }
  };

  const getRandomWord = (answer: string) => {
    const words = answer.split(" ");
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
  };

  const hintInfo = getHintInfo(hintType);
  const canAfford = coinsAvailable >= hintInfo.cost;

  const handleUseHint = () => {
    if (canAfford) {
      onUseHint(hintType);
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View
        style={[
          styles.overlay,
          {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            opacity: fadeAnim,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.overlayTouchable}
          activeOpacity={1}
          onPress={onClose}
        >
          <Animated.View
            style={[
              styles.modalContainer,
              {
                backgroundColor: theme.background,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <TouchableOpacity activeOpacity={1}>
              {/* Header */}
              <View style={styles.header}>
                <View style={styles.headerContent}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: theme.primary },
                    ]}
                  >
                    <Ionicons
                      name={hintInfo.icon as any}
                      size={24}
                      color="#FFFFFF"
                    />
                  </View>
                  <View style={styles.headerText}>
                    <Text style={[styles.title, { color: theme.text }]}>
                      {hintInfo.title}
                    </Text>
                    <Text
                      style={[
                        styles.description,
                        { color: theme.textSecondary },
                      ]}
                    >
                      {hintInfo.description}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <Ionicons
                    name="close"
                    size={24}
                    color={theme.textSecondary}
                  />
                </TouchableOpacity>
              </View>

              {/* Hint Content */}
              <View style={styles.hintContent}>
                <View
                  style={[styles.hintBox, { backgroundColor: theme.surface }]}
                >
                  <Text
                    style={[styles.hintLabel, { color: theme.textSecondary }]}
                  >
                    Hint:
                  </Text>
                  <Text style={[styles.hintText, { color: theme.text }]}>
                    {hintInfo.hint}
                  </Text>
                </View>

                {/* Cost Display */}
                <View style={styles.costContainer}>
                  <View style={styles.costInfo}>
                    <Ionicons name="star" size={20} color={theme.warning} />
                    <Text style={[styles.costText, { color: theme.text }]}>
                      Cost: {hintInfo.cost} coins
                    </Text>
                  </View>

                  <View style={styles.balanceInfo}>
                    <Text
                      style={[
                        styles.balanceLabel,
                        { color: theme.textSecondary },
                      ]}
                    >
                      Your balance:
                    </Text>
                    <Text style={[styles.balanceAmount, { color: theme.text }]}>
                      {coinsAvailable} coins
                    </Text>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={[
                      styles.cancelButton,
                      {
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                      },
                    ]}
                    onPress={onClose}
                  >
                    <Text
                      style={[styles.cancelButtonText, { color: theme.text }]}
                    >
                      Cancel
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.useHintButton,
                      {
                        backgroundColor: canAfford
                          ? theme.primary
                          : theme.error,
                      },
                    ]}
                    onPress={handleUseHint}
                    disabled={!canAfford}
                  >
                    <Ionicons name="checkmark" size={20} color="#FFFFFF" />
                    <Text style={styles.useHintButtonText}>
                      {canAfford ? "Use Hint" : "Not Enough Coins"}
                    </Text>
                  </TouchableOpacity>
                </View>

                {!canAfford && (
                  <View style={styles.warningContainer}>
                    <Ionicons name="warning" size={16} color={theme.error} />
                    <Text style={[styles.warningText, { color: theme.error }]}>
                      You need {hintInfo.cost - coinsAvailable} more coins
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlayTouchable: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    maxHeight: height * 0.8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.1)",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  closeButton: {
    padding: 8,
  },
  hintContent: {
    padding: 24,
  },
  hintBox: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.1)",
  },
  hintLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  hintText: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 24,
  },
  costContainer: {
    marginBottom: 24,
  },
  costInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  costText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  balanceInfo: {
    alignItems: "center",
  },
  balanceLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 18,
    fontWeight: "bold",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  useHintButton: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  useHintButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  warningContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
  warningText: {
    fontSize: 14,
    marginLeft: 8,
    textAlign: "center",
  },
});

export default HintModal;

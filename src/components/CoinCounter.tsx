import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useCoins } from "../context/CoinContext";
import { Ionicons } from "@expo/vector-icons";

interface CoinCounterProps {
  size?: "small" | "medium" | "large";
  showIcon?: boolean;
  showLabel?: boolean;
  onPress?: () => void;
  animated?: boolean;
}

const CoinCounter: React.FC<CoinCounterProps> = ({
  size = "medium",
  showIcon = true,
  showLabel = true,
  onPress,
  animated = true,
}) => {
  const { theme } = useTheme();
  const { coins } = useCoins();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bounceAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (animated) {
      // Bounce animation when coins change
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1.2,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [coins, animated, bounceAnim]);

  const handlePress = () => {
    if (onPress) {
      // Scale animation on press
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
      onPress();
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return {
          container: styles.smallContainer,
          icon: styles.smallIcon,
          text: styles.smallText,
          label: styles.smallLabel,
        };
      case "large":
        return {
          container: styles.largeContainer,
          icon: styles.largeIcon,
          text: styles.largeText,
          label: styles.largeLabel,
        };
      default:
        return {
          container: styles.mediumContainer,
          icon: styles.mediumIcon,
          text: styles.mediumText,
          label: styles.mediumLabel,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[
        styles.container,
        sizeStyles.container,
        { backgroundColor: theme.surface },
        onPress && styles.pressable,
      ]}
      onPress={handlePress}
      activeOpacity={onPress ? 0.8 : 1}
    >
      <Animated.View
        style={[
          styles.content,
          {
            transform: [{ scale: Animated.multiply(scaleAnim, bounceAnim) }],
          },
        ]}
      >
        {showIcon && (
          <View style={styles.iconContainer}>
            <Ionicons
              name="star"
              size={sizeStyles.icon.fontSize}
              color={theme.warning}
            />
          </View>
        )}

        <View style={styles.textContainer}>
          <Text
            style={[styles.coinAmount, sizeStyles.text, { color: theme.text }]}
          >
            {coins.toLocaleString()}
          </Text>

          {showLabel && (
            <Text
              style={[
                styles.coinLabel,
                sizeStyles.label,
                { color: theme.textSecondary },
              ]}
            >
              coins
            </Text>
          )}
        </View>
      </Animated.View>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  pressable: {
    shadowOpacity: 0.15,
    shadowRadius: 4.65,
    elevation: 8,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    alignItems: "center",
  },
  coinAmount: {
    fontWeight: "bold",
    textAlign: "center",
  },
  coinLabel: {
    textAlign: "center",
    fontWeight: "500",
  },
  // Small size
  smallContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  smallIcon: {
    fontSize: 16,
  },
  smallText: {
    fontSize: 14,
  },
  smallLabel: {
    fontSize: 10,
  },
  // Medium size
  mediumContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  mediumIcon: {
    fontSize: 20,
  },
  mediumText: {
    fontSize: 18,
  },
  mediumLabel: {
    fontSize: 12,
  },
  // Large size
  largeContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  largeIcon: {
    fontSize: 24,
  },
  largeText: {
    fontSize: 22,
  },
  largeLabel: {
    fontSize: 14,
  },
});

export default CoinCounter;

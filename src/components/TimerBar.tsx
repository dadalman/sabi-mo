import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Dimensions } from "react-native";
import { useTheme } from "../context/ThemeContext";
import Svg, { Circle } from "react-native-svg";

interface TimerBarProps {
  timeRemaining: number;
  totalTime: number;
  type?: "circular" | "linear";
  size?: "small" | "medium" | "large";
  showText?: boolean;
  animated?: boolean;
  onTimeUp?: () => void;
}

const { width } = Dimensions.get("window");

const TimerBar: React.FC<TimerBarProps> = ({
  timeRemaining,
  totalTime,
  type = "circular",
  size = "medium",
  showText = true,
  animated = true,
  onTimeUp,
}) => {
  const { theme } = useTheme();
  const progressAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const progress = timeRemaining / totalTime;
  const isLowTime = progress <= 0.3;

  useEffect(() => {
    if (animated) {
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 1000,
        useNativeDriver: false,
      }).start();

      // Pulse animation when time is low
      if (isLowTime) {
        Animated.loop(
          Animated.sequence([
            Animated.timing(pulseAnim, {
              toValue: 1.1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(pulseAnim, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
          ])
        ).start();
      } else {
        pulseAnim.setValue(1);
      }
    }

    // Check if time is up
    if (timeRemaining <= 0 && onTimeUp) {
      onTimeUp();
    }
  }, [
    timeRemaining,
    totalTime,
    animated,
    progressAnim,
    pulseAnim,
    isLowTime,
    onTimeUp,
  ]);

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return {
          container: styles.smallContainer,
          text: styles.smallText,
          strokeWidth: 4,
          radius: 20,
        };
      case "large":
        return {
          container: styles.largeContainer,
          text: styles.largeText,
          strokeWidth: 8,
          radius: 50,
        };
      default:
        return {
          container: styles.mediumContainer,
          text: styles.mediumText,
          strokeWidth: 6,
          radius: 35,
        };
    }
  };

  const sizeStyles = getSizeStyles();
  const circumference = 2 * Math.PI * sizeStyles.radius;
  const strokeDashoffset = circumference * (1 - progress);

  const getTimerColor = () => {
    if (progress > 0.6) return theme.success;
    if (progress > 0.3) return theme.warning;
    return theme.error;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) {
      return `${mins}:${secs.toString().padStart(2, "0")}`;
    }
    return `${secs}s`;
  };

  if (type === "circular") {
    return (
      <View style={[styles.container, sizeStyles.container]}>
        <Animated.View
          style={[
            styles.circularContainer,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <Svg
            width={sizeStyles.radius * 2}
            height={sizeStyles.radius * 2}
            style={styles.svg}
          >
            {/* Background circle */}
            <Circle
              cx={sizeStyles.radius}
              cy={sizeStyles.radius}
              r={sizeStyles.radius - sizeStyles.strokeWidth / 2}
              stroke={theme.surface}
              strokeWidth={sizeStyles.strokeWidth}
              fill="transparent"
            />
            {/* Progress circle */}
            <Circle
              cx={sizeStyles.radius}
              cy={sizeStyles.radius}
              r={sizeStyles.radius - sizeStyles.strokeWidth / 2}
              stroke={getTimerColor()}
              strokeWidth={sizeStyles.strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform={`rotate(-90 ${sizeStyles.radius} ${sizeStyles.radius})`}
            />
          </Svg>

          {showText && (
            <View style={styles.textOverlay}>
              <Text
                style={[
                  styles.timerText,
                  sizeStyles.text,
                  { color: getTimerColor() },
                ]}
              >
                {formatTime(timeRemaining)}
              </Text>
            </View>
          )}
        </Animated.View>
      </View>
    );
  }

  // Linear timer
  return (
    <View style={[styles.container, sizeStyles.container]}>
      <View
        style={[styles.linearContainer, { backgroundColor: theme.surface }]}
      >
        <Animated.View
          style={[
            styles.linearProgress,
            {
              backgroundColor: getTimerColor(),
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>

      {showText && (
        <Text
          style={[
            styles.timerText,
            sizeStyles.text,
            { color: getTimerColor() },
          ]}
        >
          {formatTime(timeRemaining)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  circularContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  svg: {
    position: "absolute",
  },
  textOverlay: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  linearContainer: {
    width: width - 80,
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  linearProgress: {
    height: "100%",
    borderRadius: 4,
  },
  timerText: {
    fontWeight: "600",
    textAlign: "center",
  },
  // Small size
  smallContainer: {
    marginBottom: 8,
  },
  smallText: {
    fontSize: 12,
  },
  // Medium size
  mediumContainer: {
    marginBottom: 12,
  },
  mediumText: {
    fontSize: 16,
  },
  // Large size
  largeContainer: {
    marginBottom: 16,
  },
  largeText: {
    fontSize: 20,
  },
});

export default TimerBar;

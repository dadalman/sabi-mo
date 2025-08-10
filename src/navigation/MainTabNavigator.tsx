import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import HomeScreen from "../screens/HomeScreen";
import DecksScreen from "../screens/DecksScreen";
import Game from "../screens/Game";
import Profile from "../screens/Profile";
import DeckBrowser from "../screens/DeckBrowser";
import Marketplace from "../screens/Marketplace";
import CoinStore from "../screens/CoinStore";
import CreatorDashboard from "../screens/CreatorDashboard";
import DeckBuilder from "../screens/DeckBuilder";
import Results from "../screens/Results";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";

// Wrapper component for Results to handle navigation props
const ResultsWrapper: React.FC = () => {
  const route = useRoute<RouteProp<MainStackParamList, "Results">>();
  const navigation = useNavigation();
  const { results } = route.params;

  const handleReplay = () => {
    // Navigate back to game
    navigation.navigate("Game" as never);
  };

  const handleTryNewDeck = () => {
    // Navigate to deck selection
    navigation.navigate("Decks" as never);
  };

  const handleShare = () => {
    // Handle sharing
    Alert.alert("Share", "Sharing results...");
  };

  return (
    <Results
      results={results}
      onReplay={handleReplay}
      onTryNewDeck={handleTryNewDeck}
      onShare={handleShare}
    />
  );
};

export type MainTabParamList = {
  Home: undefined;
  Decks: undefined;
  Game: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  DeckBrowser: undefined;
  Marketplace: undefined;
  CoinStore: undefined;
  CreatorDashboard: undefined;
  DeckBuilder: undefined;
  Results: {
    results: {
      correct: number;
      wrong: number;
      skipped: number;
      missed: number;
      score: number;
      bestStreak: number;
      totalCards: number;
      accuracy: number;
    };
  };
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

const MainTabNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Decks") {
            iconName = focused ? "library" : "library-outline";
          } else if (route.name === "Game") {
            iconName = focused ? "game-controller" : "game-controller-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          } else {
            iconName = "help-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.textSecondary,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: theme.surface,
        },
        headerTintColor: theme.text,
        headerTitleStyle: {
          fontWeight: "600",
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Home" }}
      />
      <Tab.Screen
        name="Decks"
        component={DecksScreen}
        options={{ title: "Decks" }}
      />
      <Tab.Screen name="Game" component={Game} options={{ title: "Play" }} />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{ title: "Profile" }}
      />
    </Tab.Navigator>
  );
};

const MainStackNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.surface,
        },
        headerTintColor: theme.text,
        headerTitleStyle: {
          fontWeight: "600",
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DeckBrowser"
        component={DeckBrowser}
        options={{ title: "Browse Decks" }}
      />
      <Stack.Screen
        name="Marketplace"
        component={Marketplace}
        options={{ title: "Marketplace" }}
      />
      <Stack.Screen
        name="CoinStore"
        component={CoinStore}
        options={{ title: "Coin Store" }}
      />
      <Stack.Screen
        name="CreatorDashboard"
        component={CreatorDashboard}
        options={{ title: "Creator Dashboard" }}
      />
      <Stack.Screen
        name="DeckBuilder"
        component={DeckBuilder}
        options={{ title: "Create Deck" }}
      />
      <Stack.Screen
        name="Results"
        component={ResultsWrapper}
        options={{ title: "Results", headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;

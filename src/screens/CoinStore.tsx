import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useCoins } from "../context/CoinContext";
import { Ionicons } from "@expo/vector-icons";

interface CoinPack {
  id: string;
  coins: number;
  price: number;
  bonus?: number;
  popular?: boolean;
  bestValue?: boolean;
}

const { width } = Dimensions.get("window");

const CoinStore: React.FC = () => {
  const { theme } = useTheme();
  const { addCoins } = useCoins();
  const [selectedPack, setSelectedPack] = useState<string | null>(null);

  const coinPacks: CoinPack[] = [
    {
      id: "1",
      coins: 100,
      price: 0.99,
      bonus: 0,
    },
    {
      id: "2",
      coins: 500,
      price: 3.99,
      bonus: 50,
      popular: true,
    },
    {
      id: "3",
      coins: 1000,
      price: 6.99,
      bonus: 150,
      bestValue: true,
    },
    {
      id: "4",
      coins: 2500,
      price: 14.99,
      bonus: 500,
    },
    {
      id: "5",
      coins: 5000,
      price: 24.99,
      bonus: 1250,
    },
  ];

  const handlePurchase = (pack: CoinPack) => {
    Alert.alert(
      "Purchase Coins",
      `Would you like to purchase ${pack.coins} coins for $${pack.price}?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Purchase",
          onPress: () => {
            // Mock purchase - in real app, this would integrate with payment system
            const totalCoins = pack.coins + (pack.bonus || 0);
            addCoins(totalCoins);
            Alert.alert(
              "Purchase Successful!",
              `You received ${totalCoins} coins!`,
              [{ text: "Great!" }]
            );
          },
        },
      ]
    );
  };

  const handleWatchAd = () => {
    Alert.alert("Watch Ad", "Watch a short video to earn 10 coins!", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Watch Ad",
        onPress: () => {
          // Mock ad watching - in real app, this would integrate with ad system
          setTimeout(() => {
            addCoins(10);
            Alert.alert("Ad Completed!", "You earned 10 coins!", [
              { text: "Thanks!" },
            ]);
          }, 2000);
        },
      },
    ]);
  };

  const renderCoinPack = (pack: CoinPack) => {
    const isSelected = selectedPack === pack.id;
    const totalCoins = pack.coins + (pack.bonus || 0);

    return (
      <TouchableOpacity
        key={pack.id}
        style={[
          styles.packCard,
          {
            backgroundColor: theme.surface,
            borderColor: isSelected ? theme.primary : "transparent",
            borderWidth: isSelected ? 2 : 0,
          },
        ]}
        onPress={() => setSelectedPack(pack.id)}
        activeOpacity={0.8}
      >
        {/* Badges */}
        <View style={styles.badgesContainer}>
          {pack.popular && (
            <View style={[styles.badge, { backgroundColor: theme.warning }]}>
              <Text style={styles.badgeText}>POPULAR</Text>
            </View>
          )}
          {pack.bestValue && (
            <View style={[styles.badge, { backgroundColor: theme.success }]}>
              <Text style={styles.badgeText}>BEST VALUE</Text>
            </View>
          )}
        </View>

        {/* Coin Amount */}
        <View style={styles.coinAmountContainer}>
          <Ionicons name="star" size={32} color={theme.warning} />
          <Text style={[styles.coinAmount, { color: theme.text }]}>
            {pack.coins.toLocaleString()}
          </Text>
        </View>

        {/* Bonus */}
        {pack.bonus && pack.bonus > 0 && (
          <View style={styles.bonusContainer}>
            <Text style={[styles.bonusText, { color: theme.success }]}>
              +{pack.bonus} BONUS
            </Text>
          </View>
        )}

        {/* Total */}
        <View style={styles.totalContainer}>
          <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>
            Total:
          </Text>
          <Text style={[styles.totalAmount, { color: theme.text }]}>
            {totalCoins.toLocaleString()} coins
          </Text>
        </View>

        {/* Price */}
        <View style={styles.priceContainer}>
          <Text style={[styles.price, { color: theme.primary }]}>
            ${pack.price}
          </Text>
        </View>

        {/* Purchase Button */}
        <TouchableOpacity
          style={[styles.purchaseButton, { backgroundColor: theme.primary }]}
          onPress={() => handlePurchase(pack)}
        >
          <Text style={styles.purchaseButtonText}>Purchase</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Coin Store</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Get coins to unlock hints and premium content
        </Text>
      </View>

      {/* Free Coins Section */}
      <View style={styles.freeCoinsSection}>
        <View
          style={[styles.freeCoinsCard, { backgroundColor: theme.surface }]}
        >
          <View style={styles.freeCoinsHeader}>
            <Ionicons name="play-circle" size={24} color={theme.primary} />
            <Text style={[styles.freeCoinsTitle, { color: theme.text }]}>
              Free Coins
            </Text>
          </View>
          <Text
            style={[
              styles.freeCoinsDescription,
              { color: theme.textSecondary },
            ]}
          >
            Watch a short video to earn 10 coins
          </Text>
          <TouchableOpacity
            style={[styles.watchAdButton, { backgroundColor: theme.primary }]}
            onPress={handleWatchAd}
          >
            <Ionicons name="play" size={20} color="#FFFFFF" />
            <Text style={styles.watchAdButtonText}>Watch Ad</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Coin Packs Section */}
      <View style={styles.packsSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Coin Packs
        </Text>
        <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
          Choose the pack that's right for you
        </Text>
      </View>

      {/* Packs Grid */}
      <ScrollView
        style={styles.packsContainer}
        contentContainerStyle={styles.packsContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.packsGrid}>{coinPacks.map(renderCoinPack)}</View>
      </ScrollView>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <View style={[styles.infoCard, { backgroundColor: theme.surface }]}>
          <Ionicons name="information-circle" size={20} color={theme.primary} />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            Coins can be used to unlock hints, skip cards, and purchase premium
            decks
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  freeCoinsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  freeCoinsCard: {
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  freeCoinsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  freeCoinsTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
  },
  freeCoinsDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  watchAdButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: "flex-start",
  },
  watchAdButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  packsSection: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  packsContainer: {
    flex: 1,
  },
  packsContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  packsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  packCard: {
    width: (width - 60) / 2,
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    position: "relative",
  },
  badgesContainer: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    gap: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  coinAmountContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    marginTop: 8,
  },
  coinAmount: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 8,
  },
  bonusContainer: {
    marginBottom: 8,
  },
  bonusText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  totalContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
  priceContainer: {
    marginBottom: 16,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
  },
  purchaseButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    minWidth: 100,
  },
  purchaseButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 12,
    flex: 1,
  },
});

export default CoinStore;

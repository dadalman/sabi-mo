import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  coins: number;
  joinDate: string;
  totalGames: number;
  bestScore: number;
}

interface PurchaseHistory {
  id: string;
  item: string;
  amount: number;
  date: string;
  type: "coins" | "deck" | "premium";
}

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("Juan Dela Cruz");

  // Mock data - replace with actual data from service
  const userProfile: UserProfile = {
    id: "1",
    name: "Juan Dela Cruz",
    email: "juan@example.com",
    avatar: "https://via.placeholder.com/100",
    coins: 1250,
    joinDate: "2024-01-15",
    totalGames: 47,
    bestScore: 89,
  };

  const purchaseHistory: PurchaseHistory[] = [
    {
      id: "1",
      item: "Premium Deck Pack",
      amount: -100,
      date: "2024-03-15",
      type: "deck",
    },
    {
      id: "2",
      item: "Coin Pack (1000 coins)",
      amount: 1000,
      date: "2024-03-10",
      type: "coins",
    },
    {
      id: "3",
      item: "Filipino Slang Deck",
      amount: -50,
      date: "2024-03-05",
      type: "deck",
    },
  ];

  const handleSaveName = () => {
    if (editedName.trim().length < 2) {
      Alert.alert("Invalid Name", "Name must be at least 2 characters long");
      return;
    }
    // TODO: Update user name in service
    setIsEditing(false);
    Alert.alert("Success", "Name updated successfully");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          // TODO: Implement logout logic
          Alert.alert("Logout", "Logout functionality to be implemented");
        },
      },
    ]);
  };

  const handleRestorePurchases = () => {
    Alert.alert(
      "Restore Purchases",
      "Restore purchases functionality to be implemented"
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
            <TouchableOpacity style={styles.editAvatarButton}>
              <Text style={styles.editAvatarButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.nameSection}>
            {isEditing ? (
              <View style={styles.editNameContainer}>
                <TextInput
                  style={styles.nameInput}
                  value={editedName}
                  onChangeText={setEditedName}
                  autoFocus
                  maxLength={30}
                />
                <View style={styles.editNameActions}>
                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSaveName}
                  >
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => {
                      setIsEditing(false);
                      setEditedName(userProfile.name);
                    }}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.nameContainer}>
                <Text style={styles.userName}>{userProfile.name}</Text>
                <TouchableOpacity
                  style={styles.editNameButton}
                  onPress={() => setIsEditing(true)}
                >
                  <Text style={styles.editNameButtonText}>✏️</Text>
                </TouchableOpacity>
              </View>
            )}
            <Text style={styles.userEmail}>{userProfile.email}</Text>
            <Text style={styles.joinDate}>
              Member since {formatDate(userProfile.joinDate)}
            </Text>
          </View>
        </View>

        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{userProfile.coins}</Text>
            <Text style={styles.statLabel}>Coins</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{userProfile.totalGames}</Text>
            <Text style={styles.statLabel}>Games Played</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{userProfile.bestScore}</Text>
            <Text style={styles.statLabel}>Best Score</Text>
          </View>
        </View>

        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleRestorePurchases}
          >
            <Text style={styles.actionButtonText}>Restore Purchases</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Purchase History</Text>
          {purchaseHistory.map((purchase) => (
            <View key={purchase.id} style={styles.historyItem}>
              <View style={styles.historyInfo}>
                <Text style={styles.historyItemName}>{purchase.item}</Text>
                <Text style={styles.historyDate}>
                  {formatDate(purchase.date)}
                </Text>
              </View>
              <Text
                style={[
                  styles.historyAmount,
                  { color: purchase.amount > 0 ? "#34C759" : "#FF3B30" },
                ]}
              >
                {purchase.amount > 0 ? "+" : ""}
                {purchase.amount} coins
              </Text>
            </View>
          ))}
        </View>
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
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  logoutButton: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#007AFF",
  },
  editAvatarButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  editAvatarButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  nameSection: {
    alignItems: "center",
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginRight: 8,
  },
  editNameButton: {
    padding: 4,
  },
  editNameButtonText: {
    fontSize: 16,
  },
  editNameContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: "#007AFF",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    minWidth: 200,
  },
  editNameActions: {
    flexDirection: "row",
    gap: 12,
  },
  saveButton: {
    backgroundColor: "#34C759",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  userEmail: {
    fontSize: 16,
    color: "#666",
    marginBottom: 4,
  },
  joinDate: {
    fontSize: 14,
    color: "#999",
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  actionsSection: {
    marginBottom: 32,
  },
  actionButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  historySection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  historyInfo: {
    flex: 1,
  },
  historyItemName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 14,
    color: "#666",
  },
  historyAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Profile;

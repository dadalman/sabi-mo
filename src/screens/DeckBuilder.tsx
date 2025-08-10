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

interface Card {
  id: string;
  jumbled: string;
  answer: string;
}

interface DeckBuilderData {
  title: string;
  description: string;
  coverImage: string;
  category: string;
  price: number | "free";
  cards: Card[];
}

const DeckBuilder: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [deckData, setDeckData] = useState<DeckBuilderData>({
    title: "",
    description: "",
    coverImage: "https://via.placeholder.com/300x200",
    category: "",
    price: "free",
    cards: [],
  });

  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [cardJumbled, setCardJumbled] = useState("");
  const [cardAnswer, setCardAnswer] = useState("");

  const categories = [
    "Basic Phrases",
    "Advanced Tagalog",
    "Filipino Slang",
    "Business Filipino",
    "Travel Filipino",
    "Family & Friends",
    "Food & Dining",
    "Custom",
  ];

  const priceOptions = [
    { value: "free", label: "Free" },
    { value: 25, label: "25 coins" },
    { value: 50, label: "50 coins" },
    { value: 100, label: "100 coins" },
  ];

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDraft = () => {
    Alert.alert("Save Draft", "Draft saved successfully!");
  };

  const handleSubmit = () => {
    if (
      !deckData.title ||
      !deckData.description ||
      deckData.cards.length === 0
    ) {
      Alert.alert(
        "Validation Error",
        "Please fill in all required fields and add at least one card."
      );
      return;
    }
    Alert.alert("Submit", "Deck submitted successfully!");
  };

  const handleAddCard = () => {
    if (!cardJumbled.trim() || !cardAnswer.trim()) {
      Alert.alert("Error", "Please fill in both jumbled text and answer.");
      return;
    }

    const newCard: Card = {
      id: Date.now().toString(),
      jumbled: cardJumbled.trim(),
      answer: cardAnswer.trim(),
    };

    setDeckData((prev) => ({
      ...prev,
      cards: [...prev.cards, newCard],
    }));

    setCardJumbled("");
    setCardAnswer("");
  };

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setCardJumbled(card.jumbled);
    setCardAnswer(card.answer);
  };

  const handleUpdateCard = () => {
    if (!editingCard || !cardJumbled.trim() || !cardAnswer.trim()) return;

    setDeckData((prev) => ({
      ...prev,
      cards: prev.cards.map((card) =>
        card.id === editingCard.id
          ? { ...card, jumbled: cardJumbled.trim(), answer: cardAnswer.trim() }
          : card
      ),
    }));

    setEditingCard(null);
    setCardJumbled("");
    setCardAnswer("");
  };

  const handleDeleteCard = (cardId: string) => {
    Alert.alert("Delete Card", "Are you sure you want to delete this card?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setDeckData((prev) => ({
            ...prev,
            cards: prev.cards.filter((card) => card.id !== cardId),
          }));
        },
      },
    ]);
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Basic Information</Text>

      <Text style={styles.inputLabel}>Deck Title *</Text>
      <TextInput
        style={styles.textInput}
        value={deckData.title}
        onChangeText={(text) =>
          setDeckData((prev) => ({ ...prev, title: text }))
        }
        placeholder="Enter deck title"
        maxLength={50}
      />

      <Text style={styles.inputLabel}>Description *</Text>
      <TextInput
        style={[styles.textInput, styles.textArea]}
        value={deckData.description}
        onChangeText={(text) =>
          setDeckData((prev) => ({ ...prev, description: text }))
        }
        placeholder="Describe your deck"
        multiline
        numberOfLines={4}
        maxLength={200}
      />

      <Text style={styles.inputLabel}>Cover Image</Text>
      <TouchableOpacity style={styles.coverImageContainer}>
        <Image
          source={{ uri: deckData.coverImage }}
          style={styles.coverImage}
        />
        <View style={styles.coverImageOverlay}>
          <Text style={styles.coverImageText}>Tap to change</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Category & Pricing</Text>

      <Text style={styles.inputLabel}>Category *</Text>
      <View style={styles.categoryGrid}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryOption,
              deckData.category === category && styles.categoryOptionSelected,
            ]}
            onPress={() => setDeckData((prev) => ({ ...prev, category }))}
          >
            <Text
              style={[
                styles.categoryOptionText,
                deckData.category === category &&
                  styles.categoryOptionTextSelected,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.inputLabel}>Price *</Text>
      <View style={styles.priceGrid}>
        {priceOptions.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.priceOption,
              deckData.price === option.value && styles.priceOptionSelected,
            ]}
            onPress={() =>
              setDeckData((prev) => ({ ...prev, price: option.value }))
            }
          >
            <Text
              style={[
                styles.priceOptionText,
                deckData.price === option.value &&
                  styles.priceOptionTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Add Cards</Text>

      <View style={styles.addCardForm}>
        <Text style={styles.inputLabel}>Jumbled Text *</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          value={cardJumbled}
          onChangeText={setCardJumbled}
          placeholder="Enter jumbled or phonetically written text"
          multiline
          numberOfLines={3}
        />

        <Text style={styles.inputLabel}>Correct Answer *</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          value={cardAnswer}
          onChangeText={setCardAnswer}
          placeholder="Enter the correct answer"
          multiline
          numberOfLines={2}
        />

        <TouchableOpacity style={styles.addCardButton} onPress={handleAddCard}>
          <Text style={styles.addCardButtonText}>Add Card</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.cardsCount}>{deckData.cards.length} cards added</Text>

      <ScrollView style={styles.cardsList}>
        {deckData.cards.map((card, index) => (
          <View key={card.id} style={styles.cardItem}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardNumber}>Card {index + 1}</Text>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={styles.cardActionButton}
                  onPress={() => handleEditCard(card)}
                >
                  <Text style={styles.cardActionButtonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.cardActionButton, styles.deleteButton]}
                  onPress={() => handleDeleteCard(card.id)}
                >
                  <Text style={styles.cardActionButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.cardJumbled}>{card.jumbled}</Text>
            <Text style={styles.cardAnswer}>Answer: {card.answer}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Review & Submit</Text>

      <View style={styles.reviewSection}>
        <Text style={styles.reviewLabel}>Title:</Text>
        <Text style={styles.reviewValue}>{deckData.title}</Text>

        <Text style={styles.reviewLabel}>Description:</Text>
        <Text style={styles.reviewValue}>{deckData.description}</Text>

        <Text style={styles.reviewLabel}>Category:</Text>
        <Text style={styles.reviewValue}>{deckData.category}</Text>

        <Text style={styles.reviewLabel}>Price:</Text>
        <Text style={styles.reviewValue}>
          {deckData.price === "free" ? "Free" : `${deckData.price} coins`}
        </Text>

        <Text style={styles.reviewLabel}>Cards:</Text>
        <Text style={styles.reviewValue}>{deckData.cards.length} cards</Text>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create New Deck</Text>
        <View style={styles.stepIndicator}>
          <Text style={styles.stepText}>Step {currentStep} of 4</Text>
        </View>
      </View>

      <ScrollView style={styles.content}>{renderCurrentStep()}</ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerButtons}>
          {currentStep > 1 && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handlePreviousStep}
            >
              <Text style={styles.secondaryButtonText}>Previous</Text>
            </TouchableOpacity>
          )}

          {currentStep < 4 ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleNextStep}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.finalButtons}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleSaveDraft}
              >
                <Text style={styles.secondaryButtonText}>Save Draft</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleSubmit}
              >
                <Text style={styles.primaryButtonText}>Submit Deck</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  stepIndicator: {
    alignItems: "center",
  },
  stepText: {
    fontSize: 14,
    color: "#666",
  },
  content: {
    flex: 1,
  },
  stepContainer: {
    padding: 20,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  coverImageContainer: {
    position: "relative",
    marginBottom: 20,
  },
  coverImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
  coverImageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  coverImageText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
  },
  categoryOption: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  categoryOptionSelected: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  categoryOptionText: {
    color: "#333",
    fontSize: 14,
  },
  categoryOptionTextSelected: {
    color: "#fff",
  },
  priceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
  },
  priceOption: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  priceOptionSelected: {
    backgroundColor: "#34C759",
    borderColor: "#34C759",
  },
  priceOptionText: {
    color: "#333",
    fontSize: 14,
  },
  priceOptionTextSelected: {
    color: "#fff",
  },
  addCardForm: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  addCardButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 16,
  },
  addCardButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cardsCount: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginBottom: 16,
  },
  cardsList: {
    maxHeight: 300,
  },
  cardItem: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardNumber: {
    fontSize: 14,
    fontWeight: "600",
    color: "#007AFF",
  },
  cardActions: {
    flexDirection: "row",
    gap: 8,
  },
  cardActionButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "#f0f0f0",
  },
  deleteButton: {
    backgroundColor: "#FFE5E5",
  },
  cardActionButtonText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#333",
  },
  cardJumbled: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    fontStyle: "italic",
  },
  cardAnswer: {
    fontSize: 14,
    color: "#666",
  },
  reviewSection: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 20,
  },
  reviewLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  reviewValue: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  footerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  finalButtons: {
    flexDirection: "row",
    gap: 12,
    flex: 1,
  },
  primaryButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    flex: 1,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    flex: 1,
  },
  secondaryButtonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default DeckBuilder;

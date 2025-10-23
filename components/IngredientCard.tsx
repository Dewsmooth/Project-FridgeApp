import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Ingredient } from "../types/Ingredient";

interface Props {
  ingredient: Ingredient;
  onPress: (ingredient: Ingredient) => void;
}

const IngredientCard: React.FC<Props> = ({ ingredient, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(ingredient)}>
      <Image
        source={{ uri: ingredient.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.name}>ชื่อ: {ingredient.name}</Text>
      <Text style={styles.detail}>
        ปริมาณ: {ingredient.quantity} {ingredient.unit}
      </Text>
      <Text style={styles.detail}>ประเภท: {ingredient.category}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  detail: {
    fontSize: 14,
    color: "#666",
  },
});

export default IngredientCard;

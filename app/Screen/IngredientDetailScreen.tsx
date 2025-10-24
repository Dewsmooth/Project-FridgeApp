import { Ionicons } from "@expo/vector-icons";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../../App"; // 👈 แก้ path ให้ตรงกับโปรเจกต์คุณ
import API from "../../config";

// 🔹 ใช้ type จาก RootStackParamList
type IngredientDetailRouteProp = RouteProp<RootStackParamList, "IngredientDetail">;
type IngredientDetailNavigationProp = StackNavigationProp<RootStackParamList, "IngredientDetail">;

const IngredientDetailScreen: React.FC = () => {
  const route = useRoute<IngredientDetailRouteProp>();
  const navigation = useNavigation<IngredientDetailNavigationProp>();

  // ✅ ตอนนี้ TypeScript จะรู้ว่า ingredient มีทุก field แล้ว
  const { ingredient } = route.params;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>

      <Image
        source={
          ingredient.image
            ? { uri: `${API.BASE_URL}/${ingredient.image}` }
            : require("../../assets/placeholder.png")
        }
        style={styles.image}
      />

      <Text style={styles.title}>{ingredient.name}</Text>
      <Text style={styles.text}>ประเภท: {ingredient.category}</Text>
      <Text style={styles.text}>ปริมาณ: {ingredient.quantity}</Text>
      <Text style={styles.expire}>วันหมดอายุ: {ingredient.expiration_date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#fff", padding: 20 },
  backButton: { position: "absolute", top: 50, left: 20 },
  image: { width: 220, height: 220, borderRadius: 15, marginTop: 70 },
  title: { fontSize: 24, fontWeight: "bold", color: "#333", marginVertical: 20 },
  text: { fontSize: 16, color: "#555", marginBottom: 8 },
  expire: { fontSize: 16, color: "#E53935", marginTop: 10, fontWeight: "600" },
});

export default IngredientDetailScreen;

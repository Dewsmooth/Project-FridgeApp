import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import API from "../../config"; // ✅ นำเข้า config

interface Ingredient {
  id: number;
  name: string;
  category: string;
  quantity: string;
  expiration_date: string;
  image?: string;
}

const categories = ["ทั้งหมด", "เนื้อ", "ผัก", "ผลไม้", "อื่นๆ"];

const IngredientsListScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ทั้งหมด");
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const API_URL = API.GG; // ✅ ใช้จาก config

  const fetchIngredients = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data: Ingredient[] = await response.json();
      setIngredients(data);
    } catch (error) {
      console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchIngredients();
    setRefreshing(false);
  };

  const filteredData =
    selectedCategory === "ทั้งหมด"
      ? ingredients
      : ingredients.filter((item) => item.category === selectedCategory);

  const renderItem = ({ item }: { item: Ingredient }) => (
    <View style={styles.card}>
      <Image
        source={
          item.image
            ? { uri: `${API.BASE_URL}/${item.image}` } // ✅ ใช้ BASE_URL จาก config
            : require("../../assets/placeholder.png")
        }
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>ประเภท: {item.category}</Text>
        <Text style={styles.text}>ปริมาณ: {item.quantity}</Text>
        <Text style={styles.expire}>หมดอายุ: {item.expiration_date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.categoryBar}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelectedCategory(cat)}
            style={[
              styles.categoryButton,
              selectedCategory === cat && styles.categorySelected,
            ]}
          >
            <Text
              style={
                selectedCategory === cat
                  ? styles.categoryTextActive
                  : styles.categoryText
              }
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={{ marginTop: 8 }}>กำลังโหลดข้อมูล...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>ไม่มีข้อมูลวัตถุดิบ</Text>
          }
          contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 10 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  categoryBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "#fff",
    elevation: 2,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categorySelected: {
    backgroundColor: "#4CAF50",
  },
  categoryText: {
    color: "gray",
    fontSize: 16,
  },
  categoryTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
  expire: {
    fontSize: 14,
    color: "red",
    marginTop: 4,
  },
  emptyText: {
    textAlign: "center",
    color: "#777",
    marginTop: 40,
  },
});

export default IngredientsListScreen;

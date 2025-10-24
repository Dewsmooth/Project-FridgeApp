import { Ionicons } from "@expo/vector-icons"; // ✅ เพิ่มการนำเข้าไอคอน
import React, { useCallback, useEffect, useState } from "react";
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
import API from "../../config";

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

  const API_URL = API.GG;

  const fetchIngredients = useCallback(async () => {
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
  }, [API_URL]);

  useEffect(() => {
    fetchIngredients();
  }, [fetchIngredients]);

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
    <TouchableOpacity
      style={styles.card}
      onPress={() => console.log("เปิดดูรายละเอียดของ:", item.name)}
    >
      <Image
        source={
          item.image
            ? { uri: `${API.BASE_URL}/${item.image}` }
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
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* 🔹 ส่วนหัวข้อ + ไอคอนแจ้งเตือน */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>รายการวัตถุดิบ</Text>
        <TouchableOpacity
          onPress={() => console.log("กดดูการแจ้งเตือน")}
          style={styles.iconButton}
        >
          <Ionicons name="notifications-outline" size={26} color="#333" />
        </TouchableOpacity>
      </View>

      {/* 🔸 แถบหมวดหมู่ */}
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

      {/* 🔸 แสดงข้อมูล */}
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#FF7A00" />
          <Text style={{ marginTop: 8, color: "#666" }}>กำลังโหลดข้อมูล...</Text>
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
          contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 16 }}
        />
      )}

      {/* 🔸 ปุ่มเพิ่มวัตถุดิบ */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => console.log("เพิ่มวัตถุดิบใหม่")}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 22,
    textAlign: "left",
    paddingLeft: 10 ,
    fontWeight: "bold",
    color: "#333",
  },
  iconButton: {
    position: "absolute",
    right: 20,
    top: 52,
  },

  categoryBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#eee",
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
  },
  categorySelected: {
    backgroundColor: "#FF7A00",
  },
  categoryText: {
    color: "#666",
    fontSize: 15,
  },
  categoryTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },

  loader: { flex: 1, justifyContent: "center", alignItems: "center" },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: 110,
    height: 110,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: "#555",
    marginVertical: 2,
  },
  expire: {
    fontSize: 13,
    color: "#E53935",
    marginTop: 4,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 40,
  },

  addButton: {
    position: "absolute",
    bottom: 25,
    right: 25,
    backgroundColor: "#FF7A00",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: -4,
  },
});

export default IngredientsListScreen;

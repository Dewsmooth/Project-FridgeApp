import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import IngredientsListScreen from "./app/Screen/HomeScreen"; // ✅ หน้ารายการวัตถุดิบ
import IngredientDetailScreen from "./app/Screen/IngredientDetailScreen"; // ✅ หน้ารายละเอียดวัตถุดิบ

// 🔹 สร้าง type สำหรับวัตถุดิบ
export interface Ingredient {
  id: number;
  name: string;
  category: string;
  quantity: string;
  expiration_date: string;
  image?: string;
}

// 🔹 สร้าง type สำหรับ Stack Navigator
export type RootStackParamList = {
  IngredientsList: undefined;
  IngredientDetail: { ingredient: Ingredient };
};

// 🔹 สร้าง Stack ที่ใช้ type ข้างบน
const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="IngredientsList"
        screenOptions={{
          headerStyle: { backgroundColor: "#FF7A00" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        {/* ✅ หน้าแสดงรายการวัตถุดิบ */}
        <Stack.Screen
          name="IngredientsList"
          component={IngredientsListScreen}
          options={{ title: "รายการวัตถุดิบ" }}
        />

        {/* ✅ หน้าแสดงรายละเอียดวัตถุดิบ */}
        <Stack.Screen
          name="IngredientDetail"
          component={IngredientDetailScreen}
          options={{ title: "รายละเอียดวัตถุดิบ" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

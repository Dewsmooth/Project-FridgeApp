import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator, StackNavigationProp } from "@react-navigation/stack";
import React from "react";
import { Button, Text, View } from "react-native";

// --- 1️⃣ สร้าง type สำหรับ stack ---
type RootStackParamList = {
  Home: undefined;
  Detail: undefined;
};

// --- 2️⃣ สร้าง type สำหรับ navigation prop ของแต่ละหน้า ---
type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, "Home">;
type DetailScreenNavigationProp = StackNavigationProp<RootStackParamList, "Detail">;

// --- 3️⃣ กำหนด props type ---
interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}
interface DetailScreenProps {
  navigation: DetailScreenNavigationProp;
}

// --- 4️⃣ หน้าหลัก ---
function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 20 }}>🏠 หน้าหลัก HomeScreen</Text>
      <Button title="ไปหน้าถัดไป →" onPress={() => navigation.navigate("Detail")} />
    </View>
  );
}

// --- 5️⃣ หน้ารายละเอียด ---
function DetailScreen({ navigation }: DetailScreenProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 20 }}>📄 หน้ารายละเอียด DetailScreen</Text>
      <Button title="กลับ" onPress={() => navigation.goBack()} />
    </View>
  );
}

// --- 6️⃣ สร้าง Stack Navigator ---
const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#4CAF50" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "หน้าแรก" }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: "รายละเอียด" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

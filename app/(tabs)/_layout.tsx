import { MaterialIcons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import CartModal from "../../components/CartModal";
import FloatingCartButton from "../../components/FloatingCartButton";
import { useAuth } from "../../contexts/AuthContext";
import { CartProvider } from "../../contexts/CartContext";

export default function TabsLayout() {
  const [isCartVisible, setCartVisible] = useState(false);
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/");
    }
  }, [loading, user]);

  if (loading || !user) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return (
    <CartProvider>
      <View style={{ flex: 1 }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarActiveTintColor: "#6C63FF",
            tabBarInactiveTintColor: "#A3A3A3",
            tabBarStyle: {
              position: "absolute",
              bottom: 20,
              left: 20,
              right: 20,
              elevation: 0,
              backgroundColor: "transparent",
              borderTopWidth: 0,
              height: 72,
            },
          }}
        >
          <Tabs.Screen
            name="home"
            options={{
              tabBarIcon: ({ color, focused }) => (
                <View
                  style={
                    focused ? styles.activeIconContainer : styles.iconContainer
                  }
                >
                  <MaterialIcons name="home" size={24} color={color} />
                  {focused && <View style={styles.activeDot} />}
                </View>
              ),
            }}
          />
          <Tabs.Screen
            name="products"
            options={{
              tabBarIcon: ({ color, focused }) => (
                <View
                  style={
                    focused ? styles.activeIconContainer : styles.iconContainer
                  }
                >
                  <MaterialIcons name="shopping-bag" size={24} color={color} />
                  {focused && <View style={styles.activeDot} />}
                </View>
              ),
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              tabBarIcon: ({ color, focused }) => (
                <View
                  style={
                    focused ? styles.activeIconContainer : styles.iconContainer
                  }
                >
                  <MaterialIcons name="person" size={24} color={color} />
                  {focused && <View style={styles.activeDot} />}
                </View>
              ),
            }}
          />
        </Tabs>

        <FloatingCartButton onPress={() => setCartVisible(true)} />
        <CartModal visible={isCartVisible} onClose={() => setCartVisible(false)} />
      </View>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
  },
  activeIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    backgroundColor: "rgba(108, 99, 255, 0.15)",
    borderRadius: 20,
  },
  activeDot: {
    position: "absolute",
    bottom: 6,
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#6C63FF",
  },
});

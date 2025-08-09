import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

const { width } = Dimensions.get("window");
const CARD_HEIGHT = 120;
const CARD_WIDTH = width * 0.9;

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function CartScreen({ onClose }: { onClose?: () => void }) {
  const { user } = useAuth();
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Recrée les valeurs animées à chaque changement de cartItems
  const animatedValues = useRef<{
    [key: number]: {
      scale: Animated.Value;
      opacity: Animated.Value;
      translateY: Animated.Value;
    };
  }>({}).current;

  useEffect(() => {
    cartItems.forEach((item) => {
      if (!animatedValues[item.id]) {
        animatedValues[item.id] = {
          scale: new Animated.Value(1),
          opacity: new Animated.Value(1),
          translateY: new Animated.Value(0),
        };
      }
    });
  }, [cartItems]);

  const animateItem = (id: number) => {
    const anim = animatedValues[id];
    if (!anim) return;

    Animated.parallel([
      Animated.timing(anim.scale, {
        toValue: 1.05,
        duration: 100,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(anim.translateY, {
        toValue: -5,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      Animated.parallel([
        Animated.timing(anim.scale, {
          toValue: 1,
          duration: 200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(anim.translateY, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const renderItem = ({ item, index }: { item: CartItem; index: number }) => {
    const anim = animatedValues[item.id];

    return (
      <Animated.View
        style={[
          styles.itemContainer,
          {
            transform: [
              { scale: anim?.scale || new Animated.Value(1) },
              { translateY: anim?.translateY || new Animated.Value(0) },
            ],
            opacity: anim?.opacity || new Animated.Value(1),
          },
        ]}
      >
        <ImageBackground
          source={{ uri: item.image }}
          style={styles.itemImage}
          imageStyle={styles.itemImageStyle}
        >
          <LinearGradient
            colors={["rgba(0,0,0,0.7)", "transparent"]}
            style={styles.gradientOverlay}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.4 }}
          />
          <View style={styles.itemContent}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.itemCategory}>{item.price} Ar</Text>
              <View style={styles.priceRow}>
                <Text style={styles.itemTotal}>
                  {(item.price * item.quantity).toFixed(2)} Ar
                </Text>
              </View>
            </View>
            <View style={styles.controlsContainer}>
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  onPress={() => {
                    decreaseQuantity(item.id);
                    animateItem(item.id);
                  }}
                  style={styles.quantityButton}
                  activeOpacity={0.9}
                >
                  <Feather name="minus" size={16} color="#fff" />
                </TouchableOpacity>

                <Text style={styles.quantityText}>{item.quantity}</Text>

                <TouchableOpacity
                  onPress={() => {
                    increaseQuantity(item.id);
                    animateItem(item.id);
                  }}
                  style={styles.quantityButton}
                  activeOpacity={0.9}
                >
                  <Feather name="plus" size={16} color="#fff" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={() => {
                  Animated.timing(animatedValues[item.id].opacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                  }).start(() => removeFromCart(item.id));
                }}
                style={styles.deleteButton}
                activeOpacity={0.9}
              >
                <MaterialIcons name="delete" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={["#f8f9fa", "#e9ecef"]} style={styles.background}>
        <View style={styles.header}>
          <Text style={styles.title}>Mon Panier</Text>
          {cartItems.length > 0 && (
            <Text style={styles.itemCount}>
              {cartItems.length} article{cartItems.length > 1 ? "s" : ""}
            </Text>
          )}
        </View>

        {cartItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIllustration}>
              <Ionicons name="cart-outline" size={80} color="#ced4da" />
            </View>
            <Text style={styles.emptyTitle}>Votre panier est vide</Text>
            <Text style={styles.emptyText}>
              Parcourez notre catalogue et découvrez nos produits
            </Text>
            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => {
                if (onClose) onClose();
                router.push("/(tabs)/products");
              }}
            >
              <Text style={styles.shopButtonText}>Découvrir les produits</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={<View style={{ height: 10 }} />}
              ListFooterComponent={<View style={{ height: 160 }} />}
            />

            <View style={styles.footer}>
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>{total.toFixed(2)} Ar</Text>
              </View>

              <TouchableOpacity
                style={styles.checkoutButton}
                activeOpacity={0.9}
                onPress={() => {
                  router.push({
                    pathname: "/checking/checkout",
                    params: {
                      items: JSON.stringify(cartItems),
                      total: total.toFixed(2),
                      username: user?.username,
                      email: user?.email,
                      userId: user?.id,
                      date: new Date().toISOString(),
                    },
                  });
                }}
              >
                <LinearGradient
                  colors={["#6a11cb", "#2575fc"]}
                  style={styles.checkoutGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.checkoutText}>Passer la commande</Text>
                  <Ionicons name="arrow-forward" size={20} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearCart}
                activeOpacity={0.7}
              >
                <Text style={styles.clearText}>Vider le panier</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  background: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: "transparent",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e1e1e",
    letterSpacing: -0.5,
  },
  itemCount: {
    fontSize: 15,
    color: "#7b7b7b",
    marginTop: 6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyIllustration: {
    backgroundColor: "#fff",
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    marginBottom: 6,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 15,
    color: "#6c757d",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 28,
  },
  shopButton: {
    backgroundColor: "#2575fc",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  shopButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  listContent: {
    paddingHorizontal: 16,
  },
  itemContainer: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    marginBottom: 18,
    borderRadius: 18,
    overflow: "hidden",
    alignSelf: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  itemImage: {
    flex: 1,
    justifyContent: "space-between",
  },
  itemImageStyle: {
    borderRadius: 18,
  },
  gradientOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "100%",
    borderRadius: 18,
  },
  itemContent: {
    flex: 1,
    flexDirection: "row",
    padding: 16,
    justifyContent: "space-between",
  },
  itemInfo: {
    flex: 1,
    justifyContent: "center",
  },
  itemName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  controlsContainer: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 10,
    padding: 5,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  quantityText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
    marginHorizontal: 10,
    minWidth: 20,
    textAlign: "center",
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#ff4d4f",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
  },
  totalLabel: {
    fontSize: 16,
    color: "#6c757d",
    fontWeight: "500",
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e1e1e",
  },
  checkoutButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 10,
    shadowColor: "#2575fc",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  checkoutGradient: {
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 8,
  },
  clearButton: {
    paddingVertical: 12,
    alignItems: "center",
  },
  clearText: {
    color: "#ff3b30",
    fontSize: 14,
    fontWeight: "600",
  },
});

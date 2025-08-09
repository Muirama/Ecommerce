import { MaterialIcons } from "@expo/vector-icons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BASE_URL from "../constant/URL";
import { useCart } from "../contexts/CartContext";
import FavoriteButton from "./FavoriteButton";
import StarRate from "./StarRate";

type Product = {
  pro_id: number;
  pro_name: string;
  pro_price: number;
  image_url: string;
  categorie: string;
  average_rating?: number;
};

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ProductListProps {
  searchQuery?: string;
  selectedCategory?: string;
  limit?: number;
}

export default function ProductList({
  searchQuery = "",
  selectedCategory = "Tous",
  limit,
}: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/products`);
        const productsWithRatings = await Promise.all(
          res.data.map(async (product: Product) => {
            try {
              const ratingRes = await axios.get(
                `${BASE_URL}/reviews/product/${product.pro_id}/average`
              );
              return {
                ...product,
                average_rating: ratingRes.data.averageRating ?? 0,
              };
            } catch {
              return {
                ...product,
                average_rating: 0,
              };
            }
          })
        );
        setProducts(productsWithRatings);
      } catch (err) {
        console.error("Erreur de chargement :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "Tous" ||
      product.categorie?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = product.pro_name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedProducts = limit
    ? filteredProducts.slice(0, limit)
    : filteredProducts;

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return (
    <View style={styles.productGrid}>
      {displayedProducts.map((product) => {
        const scale = new Animated.Value(1);

        const handlePressIn = () => {
          Animated.spring(scale, {
            toValue: 0.97,
            useNativeDriver: true,
          }).start();
        };

        const handlePressOut = () => {
          Animated.spring(scale, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
          }).start();
        };

        return (
          <AnimatedTouchable
            key={product.pro_id}
            activeOpacity={0.9}
            style={[styles.productCard, { transform: [{ scale }] }]}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => router.push(`/product/${product.pro_id}`)}
          >
            <ImageBackground
              source={{ uri: product.image_url }}
              style={styles.productImage}
              imageStyle={{ borderRadius: 20 }}
            >
              <View style={styles.favoriteIcon}>
                <FavoriteButton productId={product.pro_id} />
              </View>
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.8)"]}
                style={styles.overlay}
              />
              <View style={styles.textContainer}>
                <Text style={styles.productName} numberOfLines={1}>
                  {product.pro_name}
                </Text>
                <StarRate rating={product.average_rating ?? 0} />
                <Text style={styles.productPrice}>
                  {Number(product.pro_price).toLocaleString()} Ariary
                </Text>
              </View>
              <TouchableOpacity
                style={styles.addToCart}
                onPress={() =>
                  addToCart({
                    id: product.pro_id,
                    name: product.pro_name,
                    price: product.pro_price,
                    image: product.image_url,
                    quantity: 1,
                  })
                }
              >
                <MaterialIcons
                  name="add-shopping-cart"
                  size={18}
                  color="white"
                />
              </TouchableOpacity>
            </ImageBackground>
          </AnimatedTouchable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 18,
  },
  productCard: {
    width: "47%",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    marginBottom: 16,
    height: 240,
  },
  productImage: {
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  textContainer: {
    padding: 12,
  },
  productName: {
    fontSize: 15,
    fontWeight: "600",
    color: "white",
  },
  productPrice: {
    fontWeight: "bold",
    color: "#6C63FF",
    marginTop: 4,
    fontSize: 15,
  },
  addToCart: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: "#6C63FF",
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6C63FF",
    shadowOpacity: 0.4,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  favoriteIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
  },
});

import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ImageBackground,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ReviewForm from "../../components/ReviewForm";
import ReviewList from "../../components/ReviewList";
import BASE_URL from "../../constant/URL";
import { useAuth } from "../../contexts/AuthContext";

type Product = {
  pro_id: number;
  pro_name: string;
  pro_price: number;
  pro_description?: string;
  image_url: string;
};

const { height } = Dimensions.get("window");

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [productLoading, setProductLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showReviewList, setShowReviewList] = useState(false);
  const fetchReviews = () => setRefresh((prev) => !prev);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/");
    }
  }, [authLoading, user]);
  useEffect(() => {
    if (!id) return;

    axios
      .get(`${BASE_URL}/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err))
      .finally(() => setProductLoading(false));
  }, [id]);

  if (productLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.loader}>
        <Text style={styles.errorText}>Produit non trouvé</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={{ uri: product.image_url }}
      style={styles.background}
      blurRadius={5}
    >
      <View style={styles.overlay} />
      <TouchableOpacity onPress={() => router.push("/(tabs)/products")} style={styles.backButton}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.scrollContent}>
        <View style={styles.glassCard}>
          <ImageBackground
            source={{ uri: product.image_url }}
            style={styles.productImage}
            imageStyle={{
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
            }}
          />

          <View style={styles.infoSection}>
            <Text style={styles.name}>{product.pro_name}</Text>
            <Text style={styles.price}>{product.pro_price.toFixed(2)} Ar</Text>

            <View style={styles.descriptionContainer}>
              <ScrollView nestedScrollEnabled={true}>
                <Text style={styles.description}>
                  {product.pro_description ?? "Pas de description disponible."}
                </Text>
              </ScrollView>
            </View>
            <Pressable
              style={styles.button}
              onPress={() => setShowReviewForm(true)}
            >
              <Text style={styles.buttonText}>Laisser un commentaire</Text>
            </Pressable>

            <Pressable
              style={styles.button}
              onPress={() => setShowReviewList(true)}
            >
              <Text style={styles.buttonText}>Lire les avis</Text>
            </Pressable>

            {/* MODAL REVIEW FORM */}
            <Modal visible={showReviewForm} animationType="slide" transparent>
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <ReviewForm
                    productId={product.pro_id}
                    onSubmitSuccess={() => {
                      fetchReviews();
                      setShowReviewForm(false);
                    }}
                  />
                  <Pressable onPress={() => setShowReviewForm(false)}>
                    <Text style={styles.closeText}>Fermer</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>

            {/* MODAL REVIEW LIST */}
            <Modal visible={showReviewList} animationType="slide" transparent>
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <ReviewList
                    productId={product.pro_id}
                    refreshTrigger={refresh}
                  />
                  <Pressable onPress={() => setShowReviewList(false)}>
                    <Text style={styles.closeText}>Fermer</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },
  errorText: {
    fontSize: 16,
    color: "#FF5A5F",
  },
  background: {
    flex: 1,
    height: height,
    justifyContent: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    justifyContent: "center",
  },
  glassCard: {
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    paddingBottom: 20,
    ...Platform.select({
      ios: {
        backdropFilter: "blur(20px)",
      },
      android: {
        backgroundColor: "rgba(255, 255, 255, 0.25)",
      },
    }),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 15,
  },
  productImage: {
    width: "100%",
    height: 280,
  },
  infoSection: {
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: "600",
    color: "#D1C4FF",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#F0F0F0",
    lineHeight: 22,
  },
  descriptionContainer: {
    maxHeight: 180,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#6C63FF",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    maxHeight: "80%",
  },
  closeText: {
    marginTop: 10,
    color: "#6C63FF",
    textAlign: "center",
    fontWeight: "bold",
  },
  backButton: {
    position: "absolute",
    top: Platform.OS === "android" ? 40 : 60,
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 10,
    borderRadius: 50,
  }  
});

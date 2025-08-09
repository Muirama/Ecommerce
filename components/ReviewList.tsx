import axios from "axios";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import BASE_URL from "../constant/URL";

type Review = {
  id: number;
  rating: number;
  comment: string;
  username: string;
  created_at: string;
};

export default function ReviewList({
  productId,
  refreshTrigger,
}: {
  productId: number;
  refreshTrigger: boolean;
}) {
  const [reviews, setReviews] = useState<Review[]>([]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/reviews/product/${productId}`
      );
      setReviews(res.data);
    } catch (error) {
      console.error("Erreur chargement avis :", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId, refreshTrigger]);

  if (reviews.length === 0)
    return <Text style={styles.empty}>Aucun avis pour ce produit.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Avis des utilisateurs</Text>
      <FlatList
        data={reviews}
        keyExtractor={(item, index) => (item?.id ? item.id.toString() : index.toString())}
        renderItem={({ item }) => (
          <View style={styles.review}>
            <Text style={styles.user}>{item.username}</Text>
            <Text>
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </Text>
            {item.comment ? (
              <Text style={styles.comment}>{item.comment}</Text>
            ) : null}
            <Text style={styles.date}>
              {new Date(item.created_at).toLocaleDateString()}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  review: {
    marginBottom: 15,
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 8,
  },
  user: { fontWeight: "bold" },
  comment: { marginTop: 4 },
  date: { color: "#666", fontSize: 12, marginTop: 2 },
  empty: {
    color: "#ccc",
    fontStyle: "italic",
    marginTop: 10,
  },
});

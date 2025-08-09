import axios from "axios";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import BASE_URL from "../constant/URL";
import { useAuth } from "../contexts/AuthContext";
import StarRating from "./StarRating";

type Props = {
  productId: number;
  onSubmitSuccess: () => void;
};

export default function ReviewForm({ productId, onSubmitSuccess }: Props) {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (!user) return Alert.alert("Erreur", "Vous devez être connecté.");
    if (rating === 0) return Alert.alert("Erreur", "Veuillez noter ce produit.");

    try {
      await axios.post(`${BASE_URL}/reviews/add`, {
        user_id: user.id,
        product_id: productId,
        rating,
        comment,
      });
      setComment("");
      setRating(0);
      onSubmitSuccess();
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'avis :", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Laisser un avis</Text>
      <StarRating rating={rating} onChange={setRating} />
      <TextInput
        style={styles.input}
        placeholder="Votre commentaire (optionnel)"
        value={comment}
        onChangeText={setComment}
        multiline
      />
      <Button title="Envoyer l'avis" onPress={handleSubmit} color="#6C63FF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    padding: 10,
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 16,
  },
  input: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    height: 80,
    textAlignVertical: "top",
    marginVertical: 10,
    borderColor: "#ccc",
    borderWidth: 1,
  },
});

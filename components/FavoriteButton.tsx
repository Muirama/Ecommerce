import axios from "axios";
import { Heart } from "lucide-react-native";
import { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import BASE_URL from "../constant/URL";
import { useAuth } from "../contexts/AuthContext";

type FavoriteButtonProps = {
  productId: number;
};

export default function FavoriteButton({ productId }: FavoriteButtonProps) {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchFavorite = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/favorites/ckeck_favorites`,
          {
            params: { user_id: user?.id, product_id: productId },
          }
        );
        setIsFavorite(res.data.isFavorite);
      } catch (error) {
        console.error("Erreur vérification favoris:", error);
      }
    };

    if (user) fetchFavorite();
  }, [user, productId]);

  const toggleFavorite = async () => {
    if (!user) return;
    try {
      if (isFavorite) {
        await axios.delete(
          `${BASE_URL}/favorites/remove_favorites`,
          {
            data: { user_id: user.id, product_id: productId },
          }
        );
      } else {
        await axios.post(`${BASE_URL}/favorites/add_favorites`, {
          user_id: user.id,
          product_id: productId,
        });
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error("Erreur favoris:", error);
    }
  };

  return (
    <TouchableOpacity onPress={toggleFavorite} style={styles.favoriteButton}>
      <Heart
        color={isFavorite ? "red" : "gray"}
        fill={isFavorite ? "red" : "transparent"}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
  },
});

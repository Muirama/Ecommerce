import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BASE_URL from "../constant/URL";
import { useAuth } from "../contexts/AuthContext";

type Favorite = {
  product_id: number;
  image_url: string;
  pro_name: string;
  pro_price: number;
};

type FavoritesModalProps = {
  visible: boolean;
  onClose: () => void;
};

export default function FavoritesModal({ visible, onClose }: FavoritesModalProps) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/favorites/get_favorites/${user?.id}`);
        setFavorites(res.data);
      } catch (error) {
        console.error("Erreur chargement favoris :", error);
      } finally {
        setLoading(false);
      }
    };
  
    if (visible && user) {
      fetchFavorites();
      setLoading(false);
    }
  }, [visible, user]);
  

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Mes favoris</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="black" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#6C63FF" />
          ) : favorites.length === 0 ? (
            <Text style={styles.emptyText}>Aucun favori pour l’instant</Text>
          ) : (
            <FlatList
              data={favorites}
              keyExtractor={(item) => item.product_id.toString()}
              renderItem={({ item }) => (
                <View style={styles.item}>
                  <Image source={{ uri: item.image_url }} style={styles.image} />
                  <View style={styles.info}>
                    <Text style={styles.name}>{item.pro_name}</Text>
                    <Text style={styles.price}>{item.pro_price} Ar</Text>
                  </View>
                </View>
              )}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#000000aa",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "white",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    marginTop: 20,
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    alignItems: "center",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    color: "#6C63FF",
    fontWeight: "bold",
    marginTop: 4,
  },
});

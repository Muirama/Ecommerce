import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BASE_URL from "../constant/URL";
import { useAuth } from "../contexts/AuthContext";

interface Receipt {
  id: number;
  user_id: string;
  username: string;
  email: string;
  items: string;
  total: number;
  date: string;
}

export default function UserReceiptsModal({ visible, onClose }: {
  visible: boolean;
  onClose: () => void;
}) {
  const { user } = useAuth();
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (visible && user?.id) {
      fetch(`${BASE_URL}/checking/receipt/${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          setReceipts(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Erreur lors de la récupération des reçus:", error);
          setLoading(false);
        });
    }
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.modalTitle}>🧾 Mes Reçus</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>Fermer</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#6C63FF" />
            </View>
          ) : receipts.length === 0 ? (
            <View style={styles.center}>
              <Text style={styles.emptyText}>Aucun reçu disponible.</Text>
            </View>
          ) : (
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
              {receipts.map((receipt) => {
                const parsedItems = JSON.parse(receipt.items);
                return (
                  <View key={receipt.id} style={styles.card}>
                    <Text style={styles.title}>Reçu #{receipt.id}</Text>
                    <Text style={styles.meta}>Date: {new Date(receipt.date).toLocaleString()}</Text>
                    <View style={styles.separator} />
                    {parsedItems.map((item: any, index: number) => (
                      <View key={index} style={styles.item}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemDetail}>Qté: {item.quantity}</Text>
                        <Text style={styles.itemDetail}>Prix: {item.price} Ar</Text>
                      </View>
                    ))}
                    <View style={styles.totalBox}>
                      <Text style={styles.totalText}>Total : {receipt.total} Ar</Text>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    maxHeight: "90%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  closeButton: {
    color: "#6C63FF",
    fontWeight: "600",
  },
  center: {
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#888",
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 6,
  },
  meta: {
    fontSize: 13,
    color: "#555",
  },
  separator: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 8,
  },
  item: {
    marginBottom: 6,
  },
  itemName: {
    fontWeight: "600",
    color: "#333",
  },
  itemDetail: {
    fontSize: 13,
    color: "#666",
  },
  totalBox: {
    marginTop: 10,
    backgroundColor: "#6C63FF",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
  },
  totalText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

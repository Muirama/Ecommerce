import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ThankYouMessage from "../../components/ThankYouMessage";
import BASE_URL from "../../constant/URL";
import { useAuth } from "../../contexts/AuthContext";

export default function CheckoutScreen() {
  const { user, loading } = useAuth();
  const { items, total, username, email, userId, date } = useLocalSearchParams();
  const [isReady, setIsReady] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      setIsReady(true);
    } else if (!loading && !user) {
      router.replace("/");
    }
  }, [user, loading]);

  const saveReceipt = async () => {
    try {
      const response = await fetch(`${BASE_URL}/checking/receipt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          username,
          email,
          items,
          total: parseInt(total as string),
          date,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        console.error("Erreur serveur :", data.message);
        Alert.alert("Erreur", "Le reçu n'a pas pu être enregistré.");
      } else {
        console.log("Reçu enregistré :", data.receipt_id);
        setHasSaved(true);
        setShowThankYou(true);
        setTimeout(() => {
          router.replace("/(tabs)/home");
        }, 3000);
      }
    } catch (error) {
      console.error("Erreur réseau :", error);
      Alert.alert("Erreur", "Impossible de contacter le serveur.");
    }
  };

  if (loading || !isReady) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Chargement...</Text>
      </View>
    );
  }

  const hasValidData = items && total && username && email && userId && date;

  if (!hasValidData) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Aucun reçu disponible.</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/products")}>
          <Text style={styles.emptySubtext}>
            Veuillez effectuer un achat pour voir le reçu.
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const cartItems = JSON.parse(items as string);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.receipt}>
        <Text style={styles.title}>🧾 Reçu d'achat</Text>

        <View style={styles.separator} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 Client</Text>
          <Text style={styles.text}>Nom : {username}</Text>
          <Text style={styles.text}>Email : {email}</Text>
          <Text style={styles.text}>ID : {userId}</Text>
          <Text style={styles.text}>
            Date : {new Date(date as string).toLocaleString()}
          </Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛒 Articles</Text>
          {cartItems.map((item: any) => (
            <View key={item.id} style={styles.item}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.text}>Prix unitaire : {item.price} Ar</Text>
              <Text style={styles.text}>Quantité : {item.quantity}</Text>
              <Text style={styles.text}>
                Total : {(item.price * item.quantity).toFixed(2)} Ar
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.separator} />

        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total payé</Text>
          <Text style={styles.totalText}>{total} Ar</Text>
        </View>

        {showThankYou && <ThankYouMessage />}
      </View>

      {!hasSaved && (
        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveReceipt}
        >
          <Text style={styles.saveButtonText}>💾 Enregistrer le reçu</Text>
        </TouchableOpacity>
      )}

      {!hasSaved && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelButtonText}>↩️ Annuler et revenir</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#e9ecef",
  },
  receipt: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#212529",
  },
  section: {
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    color: "#495057",
  },
  text: {
    fontSize: 15,
    color: "#343a40",
    marginBottom: 2,
  },
  item: {
    marginBottom: 12,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#dee2e6",
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#212529",
    marginBottom: 4,
  },
  totalBox: {
    marginTop: 10,
    paddingVertical: 12,
    backgroundColor: "#212529",
    borderRadius: 12,
    alignItems: "center",
  },
  totalLabel: {
    color: "#adb5bd",
    fontSize: 14,
    marginBottom: 4,
  },
  totalText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    fontVariant: ["tabular-nums"],
  },
  separator: {
    borderStyle: "dashed",
    borderWidth: 0.5,
    borderColor: "#ced4da",
    marginVertical: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6c757d",
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 16,
    color: "#adb5bd",
    textAlign: "center",
  },
  cancelButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ced4da",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  cancelButtonText: {
    color: "#495057",
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#198754",
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

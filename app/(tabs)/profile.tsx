import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Avatar } from "react-native-paper";
import FavoritesModal from "../../components/FavoritesModal";
import UserReceiptsModal from "../../components/UserReceiptsModal";
import { useAuth } from "../../contexts/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [receiptModal, setReceiptModalVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <Avatar.Image
          source={{ uri: "https://i.pravatar.cc/150?img=3" }}
          size={100}
          style={styles.avatar}
        />
        <Text style={styles.userName}> {user?.username} </Text>
        <Text style={styles.userEmail}> {user?.email} </Text>
        <Text style={styles.userEmail}> {user?.id} </Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Commandes</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>4</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => setReceiptModalVisible(true)}
        >
          <MaterialIcons name="history" size={24} color="#6C63FF" />
          <Text style={styles.menuText}>Historique</Text>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <UserReceiptsModal
          visible={receiptModal}
          onClose={() => setReceiptModalVisible(false)}
        />

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => setModalVisible(true)}
        >
          <MaterialIcons name="favorite-border" size={24} color="#6C63FF" />
          <Text style={styles.menuText}>Wishlist</Text>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <FavoritesModal visible={modalVisible} onClose={() => setModalVisible(false)} />

        <TouchableOpacity style={styles.menuItem}>
          <MaterialIcons name="settings" size={24} color="#6C63FF" />
          <Text style={styles.menuText}>Paramètres</Text>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuItem, styles.logoutButton]}
          onPress={logout}
        >
          <MaterialIcons name="logout" size={24} color="#FF6B6B" />
          <Text style={[styles.menuText, { color: "#FF6B6B" }]}>
            Déconnexion
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F8",
  },
  header: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  avatar: {
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#6C63FF",
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  userEmail: {
    color: "#888",
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 20,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6C63FF",
  },
  statLabel: {
    color: "#888",
    fontSize: 14,
  },
  menuContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },
  logoutButton: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
});

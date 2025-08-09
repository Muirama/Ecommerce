import { router } from "expo-router";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import accessoires from "../../assets/images/accessoire.jpg";
import consommables from "../../assets/images/consommable.jpg";
import electro from "../../assets/images/electro.jpg";
import meubles from "../../assets/images/meuble.jpg";
import CarouselBanniere from "../../components/CarouselBanniere";
import FeaturedCategoryCard from "../../components/FeaturedCategoryCard";
import ProductList from "../../components/ProductList";

const featured = [
  {
    name: "Consommables",
    image: consommables,
    category: "Consommables",
  },
  {
    name: "Electroniques",
    image: electro,
    category: "Electroniques",
  },
  {
    name: "Meubles",
    image: meubles,
    category: "Meubles",
  },
  {
    name: "Accessoires",
    image: accessoires,
    category: "Accessoires",
  },
];

export default function HomeScreen() {

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      {/* Baniere */}
      <View style={styles.baniere}>
        <CarouselBanniere />
      </View>

      {/* Catégories populaires */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Catégories populaires</Text>
        </View>
        <FlatList
          horizontal
          data={featured}
          keyExtractor={(item) => item.name}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => (
            <FeaturedCategoryCard
              name={item.name}
              image={item.image}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/products",
                  params: { category: item.category },
                })
              }
            />
          )}
        />
      </View>

      {/* Produits populaires */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nouveautés</Text>
          <TouchableOpacity onPress={() => router.push("/(tabs)/products")}>
            <Text style={styles.seeAll}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        <ProductList limit={2} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Conteneur principal
  container: {
    flex: 1,
    backgroundColor: "#F5F5F8",
  },

  // Banière
  baniere: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  // Infos utilisateur
  userInfo: {
    marginTop: 20,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  userTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 4,
  },
  userText: {
    fontSize: 14,
    color: "#555",
  },

  // Sections générales (catégories, produits, etc.)
  section: {
    marginTop: 24,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  seeAll: {
    color: "#6C63FF",
    fontSize: 14,
    fontWeight: "600",
  },

  // Catégories
  categoryList: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    gap: 16,
  },
  categoryCard: {
    alignItems: "center",
    width: 80,
  },
  categoryIconContainer: {
    backgroundColor: "#fff",
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  categoryIcon: {
    fontSize: 28,
  },
  categoryName: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "500",
    color: "#555",
    textAlign: "center",
  },
});

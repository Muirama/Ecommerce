import SearchBar from "@/components/SearchBar";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import ProductList from "../../components/ProductList";

const categories = [
  "Tous",
  "Consommables",
  "Electroniques",
  "Meubles",
  "Accessoires",
];

export default function ProductsScreen() {
  const params = useLocalSearchParams();
  const initialCategory =
    typeof params.category === "string" ? params.category : "Tous";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (typeof params.category === "string") {
      setSelectedCategory(params.category);
    }
  }, [params.category]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === item && styles.activeCategory,
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item && styles.activeCategoryText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <ProductList
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F8",
    paddingTop: 20,
    paddingHorizontal: 16,
  },
  categoryList: {
    marginLeft: 20,
    paddingVertical: 10,
    gap: 10,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  activeCategory: {
    backgroundColor: "#6C63FF",
    borderColor: "#6C63FF",
  },
  categoryText: {
    color: "#555",
    fontSize: 14,
    fontWeight: "600",
  },
  activeCategoryText: {
    color: "#fff",
  },
});

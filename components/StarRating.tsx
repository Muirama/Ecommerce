import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity, View } from "react-native";

type StarRatingProps = {
  rating: number; 
  onChange?: (rating: number) => void;
  size?: number;
};

export default function StarRating({ rating, onChange, size = 24 }: StarRatingProps) {
  const handlePress = (index: number) => {
    if (onChange) {
      onChange(index + 1);
    }
  };

  return (
    <View style={{ flexDirection: "row" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <TouchableOpacity
          key={i}
          onPress={() => handlePress(i)}
          activeOpacity={onChange ? 0.6 : 1}
          disabled={!onChange}
        >
          <Ionicons
            name={i < rating ? "star" : "star-outline"}
            size={size}
            color="#FFD700"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

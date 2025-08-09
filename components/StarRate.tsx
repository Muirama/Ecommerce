import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";

type StarRateProps = {
  rating: number;
};

const StarRate = ({ rating }: StarRateProps) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    const name =
      rating >= i
        ? "star"
        : rating >= i - 0.5
        ? "star-half"
        : "star-border";

    stars.push(
      <MaterialIcons key={i} name={name} size={16} color="#FFD700" />
    );
  }

  return <View style={{ flexDirection: "row", marginTop: 4 }}>{stars}</View>;
};

export default StarRate;

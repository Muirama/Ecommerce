import { LinearGradient } from "expo-linear-gradient";
import { ImageBackground, StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  name: string;
  image: object;
  onPress: () => void;
};

export default function FeaturedCategoryCard({ name, image, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <ImageBackground source={ image } style={styles.image} imageStyle={{ borderRadius: 16 }}>
        <LinearGradient colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.8)"]} style={styles.overlay} />
        <Text style={styles.name}>{name}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    height: 100,
    borderRadius: 16,
    overflow: "hidden",
    marginRight: 16,
  },
  image: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  name: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    padding: 12,
  },
});

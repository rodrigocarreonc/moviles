import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface CardProps {
  title: string;
  image: string;
  description: string;
  onPress?: () => void;
}

const Card = ({ title, image, description, onPress }: CardProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => {
        (styles.card, pressed && styles.cardPressed);
      }}
    >
      <Image source={{ uri: image }} style={styles.image}></Image>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffff",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  content: {
    padding: 16,
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 8, color: "#333" },
  description: { fontSize: 14, color: "#666" },
  cardPressed: {
    opacity: 0.5,
  },
});

export default Card;

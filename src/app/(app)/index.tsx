import Card from "@/components/ui/cards";
import { CardItem } from "@/types/CardItem";
import { deleteToken } from "@/utils/tokenStorage";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface DummyProduct {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

interface DummyResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

const adaptProductToCardItem = (p: DummyProduct): CardItem => ({
  id: String(p.id),
  title: p.title,
  image: p.thumbnail,
  description: p.description,
});

const API_URL = "https://dummyjson.com/products?limit=10";

export default function HomeScreen() {
  const router = useRouter();
  const [cards, setCards] = useState<CardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleLogout = async () => {
    await deleteToken();
    router.replace("/(auth)/login");
  };

  const fetchCards = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Error HTTP: ${response.status}");
      const data: DummyResponse = await response.json();
      const adapted = data.products.map(adaptProductToCardItem);
      setCards(adapted);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchCards();
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Cargando productos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error al cargar productos: {error}</Text>
        <Pressable onPress={fetchCards} style={styles.retryButton}>
          <Text>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <>
      <Pressable onPress={handleLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </Pressable>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        onRefresh={onRefresh}
        refreshing={refreshing}
        ListEmptyComponent={() => (
          <View style={styles.centered}>
            <Text>No hay productos disponibles.</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Card
            title={item.title}
            image={item.image}
            description={item.description}
            onPress={() =>
              router.push({
                pathname: "/details" as any,
                params: { item: JSON.stringify(item) },
              })
            }
          ></Card>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#197b56",
  },
  listContent: { paddingTop: 16, paddingBottom: 16 },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  message: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#000",
  },
  errorText: {
    marginBottom: 16,
    fontSize: 16,
    color: "red",
  },
  retryButton: {
    padding: 12,
    backgroundColor: "#197b56",
    borderRadius: 8,
  },
  logoutButton: {
    padding: 12,
    backgroundColor: "#ff0000",
    borderRadius: 8,
    marginBottom: 16,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

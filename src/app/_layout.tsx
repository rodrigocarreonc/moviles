import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function TabLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="index"
          options={{ title: "Tarjetas" }}
        ></Stack.Screen>
        <Stack.Screen
          name="details"
          options={{ title: "Detalle" }}
        ></Stack.Screen>
      </Stack>
    </SafeAreaProvider>
  );
}

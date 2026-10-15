import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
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

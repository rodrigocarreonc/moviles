import { getToken } from "@/utils/tokenStorage";
import { Redirect, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
export default function AppLayout() {
  const [checking, setChecking] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  useEffect(() => {
    (async () => {
      const token = await getToken();
      setIsLoggedIn(!!token);
      setChecking(false);
    })();
  }, []);

  if (checking) {
    return (
      <View
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      ></View>
    );
  }

  if (!isLoggedIn) {
    return <Redirect href="/(auth)/login"></Redirect>;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Tarjetas" }}></Stack.Screen>
      <Stack.Screen
        name="details"
        options={{ title: "Detalle" }}
      ></Stack.Screen>
    </Stack>
  );
}

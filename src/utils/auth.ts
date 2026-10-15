export interface AuthResponse {
  token: string;
}

const AUTH_URL = process.env.EXPO_PUBLIC_API_URL;

export async function login(
  username: string,
  password: string,
): Promise<string> {
  if (!AUTH_URL) {
    throw new Error("EXPO_PUBLIC_API_URL no está configurada");
  }

  const response = await fetch(`${AUTH_URL}/api-token-auth/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Credenciales Invalidas");
  }

  const data: AuthResponse = await response.json();
  return data.token;
}

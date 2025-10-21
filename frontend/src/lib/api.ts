
// 🔗 URL de base de ton backend Django
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Fonction utilitaire pour faire des requêtes HTTP
export async function apiFetch(endpoint: string, options?: RequestInit) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erreur API ${response.status}: ${errorText}`);
  }

  return response.json();
}


"use client";

import IncrementWastes_types from "../../components/IncrementCollects";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Cities } from "../../types/cities";


export default function HomePage() {
  const [cities, setCities] = useState<Cities[]>([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCities = async () => {
      setLoading(true);
      try {
        const response = await axios.get<Cities[]>(
          "http://localhost:8000/cities/"
        );
        setCities(response.data);
      } catch (error) {
        console.error("Erreur lors du fetch des villes :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCities();
  }, []);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCity(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Ville sélectionnée :", selectedCity);
    // Ici tu peux ajouter l'envoi de la collecte
  };

  return (
    <div>
      <h1>Vos Collectes</h1>

      {loading ? (
        <p>Chargement des villes...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor="city">Sélectionne ta ville</label>
          <select
            id="city"
            value={selectedCity}
            onChange={handleSelectChange}
          >
            <option value="">-- Sélectionne une ville --</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.city}
              </option>
            ))}
          </select>

          {/* Ton composant pour les types de déchets */}
          <IncrementWastes_types />

          <button type="submit">Envoyer la collecte</button>
        </form>
      )}
    </div>
  );
}
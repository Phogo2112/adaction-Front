"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import type { Wastes_types } from "../types/wastes_types";

export default function IncrementWastes_types() {
  const [wastes_types, setWastes_types] = useState<Wastes_types[]>([]);
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState<Record<number, number>>({});

  // Récupérer tous les types de déchets
  const fetchWastes_types = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Wastes_types[]>(
        "http://localhost:8000/wastes_types/"
      );
      setWastes_types(response.data);
      // Initialise chaque compteur à 0
      const initialCounts: Record<number, number> = {};
      response.data.forEach((v) => {
        initialCounts[v.id] = 0;
      });
      setCounts(initialCounts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  // Helper: récupère la valeur par nom fonctionnel (ex: 'glass_nb')
  const getCountByName = (name: string): number => {
    const item = wastes_types.find((w) => w.name === name);
    return item ? (counts[item.id] || 0) : 0;
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`http://localhost:8000/volunteers/1/add_points/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          glass_nb: counts[1],
          butt_nb: counts[2],
          plastic_nb: counts[3],
          electronics_nb: counts[4],
          metalic_nb: counts[5],
        }),
      });
      console.log("📦 Données envoyées:", {
        glass_nb: getCountByName('glass'),
        butt_nb: getCountByName('butt'),
        plastic_nb: getCountByName('plastic'),
        electronics_nb: getCountByName('electronics'),
        metalic_nb: getCountByName('metalic'),
      });
      const data = await response.json();
      console.log("✅ Réponse:", data);
    } catch (err) {
      console.error("❌ Erreur:", err);
    }
  };
  
  const handleChange = (id: number, value: string) => {
    setCounts(prev => ({
      ...prev,
      [id]: parseInt(value) || 0
    }));
  };

  useEffect(() => {
    fetchWastes_types();
  }, []);
  return (
    <div className="flex flex-col justify-center items-center">
      <ul className="flex flex-col gap-3 p-4 bg-gray-50 rounded-xl w-full max-w-md">
  {wastes_types.map((item) => (
    <li
      key={item.id}
      className="flex items-center justify-between bg-white shadow-sm rounded-lg p-2"
    >
      {/* Icône + texte */}
      <div className="flex items-center gap-3">
        <span className="text-2xl">{item.label}</span>
        <p className="text-gray-700 font-medium">{item.name}</p>
      </div>

      {/* Champ de saisie (nombre) */}
      <input
        type="number"
        min="0"
        value={counts[item.id] || 0}
        onChange={(e) => handleChange(item.id, e.target.value)}
        className="w-16 text-center border border-gray-300 rounded-md focus:ring-2 focus:ring-green-400"
      />
    </li>
  ))}
</ul>

<button onClick={handleSubmit} className=" bg-gray-300 w-[60px] text-center hover:bg-grey-700 hover:text-green-500  ">Envoyé</button>
    </div>
  );
}

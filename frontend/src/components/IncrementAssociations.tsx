"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import type { Association } from "../types/associations";
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
export default function IncrementAssociations() {
  const [associations, setAssociations] = useState<Association[]>([]);
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState<Record<number, number>>({});

  async function deletePoints() {
    try {
      const response = await fetch(`${apiUrl}/volunteers/1/delete_points/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ points: 100 }), // 👈 le nombre de points à retirer
      });
  
      const data = await response.json();
      console.log("✅ Réponse du serveur:", data);
    } catch (error) {
      console.error("❌ Erreur lors du retrait de points:", error);
    }
  }


  const fetchAssociation = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Association[]>(
        `${apiUrl}/associations/`
      );
      setAssociations(response.data);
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
  useEffect(() => {
    fetchAssociation();
  }, []);
  return (
    <div>
      <ul className="">
        {associations.map((a) => (
          <li className="flex flex-row justify-evenly items-center " key={a.id}>
            <div className="flex flex-row items-center justify-center ">
              {a.image}
              {a.description}
            </div>
            <button className="bg-green-500 px-4 mx-4 my-2.5 py-2.5" onClick={deletePoints} >
              {a.points}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

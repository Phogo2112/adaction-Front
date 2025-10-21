"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import type { Volunteers } from "../types/volunteers";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
export default function IncrementVolunteers() {
  const [volunteers, setVolunteers] = useState<Volunteers[]>([]);
  const [loading, setLoading] = useState(false);

  // Récupérer tous les bénévoles
  const fetchVolunteers = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Volunteers[]>(
        `${apiUrl}/volunteers/`
      );
      setVolunteers(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  // Supprimer un volontaire
  const deleteVolunteer = async (id: number) => {
    try {
      await axios.delete(`${apiUrl}/volunteers/1/volunteers_delete`);
      // Mettre à jour l'état local pour enlever le volontaire
      setVolunteers(volunteers.filter((v) => v.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Mettre à jour un volontaire (exemple : changer firstname et lastname)
  const updateVolunteer = async (id: number) => {
    const newFirstname = prompt("Entrez le nouveau prénom :");
    const newLastname = prompt("Entrez le nouveau nom :");

    if (!newFirstname || !newLastname) return;

    try {
      const response = await axios.put<Volunteers>(
        `${apiUrl}/volunteers/1/`,
        { firstname: newFirstname, lastname: newLastname }
      );
      
      // Mettre à jour l'état local
      setVolunteers(volunteers.map((v) => (v.id === id ? response.data : v)));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Tout les bénévoles</h1>
      <div><p>points user : </p></div>
      <ul className="flex items-center gap-3 flex-col bg-blue-600">
        {volunteers.map((v) => (
          <li className="flex flex-row items-center justify-evenly bg-red-600" key={v.id}>
            <div className=" text-2xl">
            {v.firstname} {v.lastname}{" "}</div>
            <div className="flex justify-evenly items-center bg-amber-500">
              <button
                className="bg-gray-300 p-1 m-2"
                onClick={() => updateVolunteer(v.id)}
                style={{ marginRight: "5px" }}
              >
                Modifier
              </button>
              <button
                className="bg-gray-300 p-1 m-2"
                onClick={() => deleteVolunteer(v.id)}
              >
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

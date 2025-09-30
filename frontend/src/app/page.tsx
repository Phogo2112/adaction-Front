"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface Client {
  id: number;
  nom: string;
  prenom: string;
  email : string;
  points : number;
}

export default function Home() {
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    axios.get<Client[]>("http://127.0.0.1:8000/clients/")
      .then(res => setClients(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1  className="flex justify-center items-center">BDD client</h1>
      {clients.map(client => (
        <div className="py-3.5" key={client.id}>  {client.nom} {client.prenom} {client.points}</div>
      ))}
    </div>
  );
}

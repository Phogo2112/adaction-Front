"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface Collects{
  id:number;
  nom:string;
  date:string;

}
interface Coordinates{
  id: number;
  lat:number;
  lng:number;
}

interface association{
  id: number;
  name : string;
  description: string;
  points: number;
  image:string;
}

interface Volunteers {
  id: number;
  firstname: string;
  lastname: string;
  email : string;
  points : number;
}
interface Cities{
  id:number;
  name:string;
}
interface Wastes_types{
  id:number;
  name:string;
  label:string;
  className:string;
}

export default function Home() {
  const [Volunteers, setVolunteers] = useState<Volunteers[]>([]);
  // const [Collects, setCollects] = useState<Collects[]>([])


  useEffect(() => {
    axios.get<Volunteers[]>("http://127.0.0.1:8000/api/Volunteers/")
      .then(res => setVolunteers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1  className="flex justify-center items-center">BDD Volunteers</h1>
      {Volunteers.map(Volunteers => (
        <div className="py-3.5" key={Volunteers.id}>  {Volunteers.firstname} {Volunteers.lastname} {Volunteers.points}</div>
      ))}
    </div>
  );
}

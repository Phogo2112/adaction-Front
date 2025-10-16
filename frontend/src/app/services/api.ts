// instance des axios

import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000/", // l'url de départ pour django ensuite on ajoute via api les suite d'url(les table etc...).
  headers: {
    "Content-Type": "application/json",
  },
});
import axios from "axios";

export const API = axios.create({
  baseURL: "https://reqres.in/api",
  headers: { "Content-Type": "application/json" },
});

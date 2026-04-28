import axios from "axios";

const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

export const getPokemons = (limit = 50) => api.get(`/pokemon?limit=${limit}`);

export const getPokemonByName = (name) => api.get(`/pokemon/${name}`);

export const getTypes = () => api.get("/type");

export const getPokemonByType = (type) => api.get(`/type/${type}`);

export const getPokemonsPaginated = (limit = 20, offset = 0) =>
  api.get(`/pokemon?limit=${limit}&offset=${offset}`);

export default api;

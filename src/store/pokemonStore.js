import { defineStore } from "pinia";
import { ref } from "vue";
import { getPokemonByType, getPokemonsPaginated } from "../services/api";

export const usePokemonStore = defineStore("pokemon", () => {
  const pokemons = ref([]);
  const offset = ref(0);
  const limit = 20;
  const loading = ref(false);
  const hasMore = ref(true);
  const activeType = ref("");

  const resetList = () => {
    pokemons.value = [];
    offset.value = 0;
    hasMore.value = true;
  };

  const loadPokemons = async () => {
    if (loading.value || !hasMore.value || activeType.value) return;

    loading.value = true;

    try {
      const res = await getPokemonsPaginated(limit, offset.value);
      const results = res.data.results ?? [];

      if (!results.length) {
        hasMore.value = false;
        return;
      }

      pokemons.value.push(...results);
      offset.value += limit;
    } finally {
      loading.value = false;
    }
  };

  const filterByType = async (type) => {
    activeType.value = type ?? "";

    if (!activeType.value) {
      resetList();
      await loadPokemons();
      return;
    }

    loading.value = true;
    hasMore.value = false;

    try {
      const res = await getPokemonByType(activeType.value);
      pokemons.value = res.data.pokemon.map(({ pokemon }) => pokemon);
    } finally {
      loading.value = false;
    }
  };

  return {
    activeType,
    hasMore,
    loading,
    pokemons,
    filterByType,
    loadPokemons,
    resetList,
  };
});

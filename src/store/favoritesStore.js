import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useFavoritesStore = defineStore("favorites", () => {
  const favorites = ref([]);

  const load = () => {
    const saved = localStorage.getItem("favorites");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        favorites.value = parsed
          .filter((p) => p.name && p.url)
          .map((p) => ({
            name: p.name,
            url: p.url.endsWith("/") ? p.url : `${p.url}/`,
          }));
      } catch {
        favorites.value = [];
      }
    }
  };

  watch(
    favorites,
    (val) => {
      localStorage.setItem("favorites", JSON.stringify(val));
    },
    { deep: true },
  );

  // 🔍 garante unicidade por nome
  const isFavorite = (name) => {
    return favorites.value.some((f) => f.name === name);
  };

  // ⭐ toggle seguro (sem duplicar)
  const toggleFavorite = (pokemon) => {
    const exists = isFavorite(pokemon.name);

    if (exists) {
      favorites.value = favorites.value.filter((f) => f.name !== pokemon.name);
    } else {
      favorites.value.push({
        name: pokemon.name,
        url: pokemon.url,
      });
    }
  };

  return {
    favorites,
    load,
    isFavorite,
    toggleFavorite,
  };
});

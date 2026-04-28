<template>
  <div>
    <TypeFilter @filter="pokemonStore.filterByType" />

    <!-- farito -->
    <div v-if="favoritesStore.favorites.length" class="mb-4">
      <h4>⭐ Favoritos</h4>
      <div class="row">
        <PokemonCard
          v-for="pokemon in favoritesStore.favorites"
          :key="pokemon.name"
          :pokemon="pokemon"
        />
      </div>
    </div>

    <!-- lista -->
    <div class="row">
      <PokemonCard
        v-for="pokemon in pokemonStore.pokemons"
        :key="pokemon.name"
        :pokemon="pokemon"
      />
    </div>

    <!-- trigger scroll -->
    <div ref="loadMoreRef" class="text-center my-4">
      <div v-if="pokemonStore.loading" class="spinner-border"></div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import PokemonCard from "../components/PokemonCard.vue";
import TypeFilter from "../components/TypeFilter.vue";
import { useFavoritesStore } from "../store/favoritesStore";
import { usePokemonStore } from "../store/pokemonStore";

const loadMoreRef = ref(null);
const favoritesStore = useFavoritesStore();
const pokemonStore = usePokemonStore();
let observer;

onMounted(() => {
  if (!pokemonStore.pokemons.length && !pokemonStore.activeType) {
    pokemonStore.loadPokemons();
  }

  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      pokemonStore.loadPokemons();
    }
  });

  if (loadMoreRef.value) {
    observer.observe(loadMoreRef.value);
  }
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <div
    v-if="pokemon"
    class="card p-4"
    :style="{ borderTop: `5px solid ${themeColor}` }"
  >
    <!-- btn voltar -->
    <button class="btn btn-outline-secondary mb-3" @click="goBack">
      ← Voltar
    </button>

    <div class="card p-4">
      <div class="row align-items-center">
        <!-- img -->
        <div class="col-md-4 text-center">
          <img :src="imageUrl" class="img-fluid" style="max-height: 250px" />
        </div>

        <!-- inf -->
        <div class="col-md-8">
          <div class="d-flex align-items-center gap-2">
            <h2 class="text-capitalize mb-0">
              {{ pokemon.name }}
            </h2>

            <button class="btn btn-outline-warning" @click="toggleFavorite">
              <i :class="isFav ? 'bi bi-star-fill' : 'bi bi-star'"></i>
            </button>
          </div>
          <!-- tipos -->
          <div class="mb-3">
            <span
              v-for="t in pokemon.types"
              :key="t.type.name"
              class="badge me-2 text-capitalize"
              :style="{ backgroundColor: typeColors[t.type.name] }"
            >
              {{ t.type.name }}
            </span>
          </div>

          <!-- stats -->
          <h5>Status</h5>
          <ul class="list-group mb-3">
            <li
              v-for="s in pokemon.stats"
              :key="s.stat.name"
              class="list-group-item d-flex justify-content-between"
            >
              <span class="text-capitalize">{{ s.stat.name }}</span>
              <strong>{{ s.base_stat }}</strong>
            </li>
          </ul>

          <!-- habilidade -->
          <h5>Habilidades</h5>
          <ul>
            <li
              v-for="a in pokemon.abilities"
              :key="a.ability.name"
              class="text-capitalize"
            >
              {{ a.ability.name }}
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="d-flex justify-content-between mt-4">
      <button
        class="btn btn-outline-primary"
        @click="prevPokemon"
        :disabled="pokemon.id === 1"
      >
        ← Anterior
      </button>

      <button class="btn btn-outline-primary" @click="nextPokemon">
        Próximo →
      </button>
    </div>
  </div>

  <!-- loading -->
  <div v-else class="text-center">
    <div class="spinner-border"></div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getPokemonByName } from "../services/api";
import { typeColors } from "../utils/typeColors";
import { useFavoritesStore } from "../store/favoritesStore";

const route = useRoute();
const router = useRouter();

const pokemon = ref(null);

const store = useFavoritesStore();

const isFav = computed(() => {
  return pokemon.value && store.isFavorite(pokemon.value.name);
});

const toggleFavorite = () => {
  store.toggleFavorite({
    name: pokemon.value.name,
    url: `https://pokeapi.co/api/v2/pokemon/${pokemon.value.id}/`,
  });
};

// carregar dados
const loadPokemon = async () => {
  try {
    const res = await getPokemonByName(route.params.name);
    pokemon.value = res.data;
  } catch (e) {
    console.error("Erro ao carregar Pokémon", e);
  }
};

// imagem oficial HD
const imageUrl = computed(() => {
  if (!pokemon.value) return "";

  return pokemon.value.sprites.other["official-artwork"].front_default;
});

// voltar
const goBack = () => {
  router.back();
};

const mainType = computed(() => {
  return pokemon.value?.types[0]?.type.name;
});

const themeColor = computed(() => {
  return typeColors[mainType.value] || "#999";
});

const goToPokemon = (id) => {
  pokemon.value = null;
  router.push(`/pokemon/${id}`);
};

const nextPokemon = () => {
  goToPokemon(pokemon.value.id + 1);
};

const prevPokemon = () => {
  if (pokemon.value.id > 1) {
    goToPokemon(pokemon.value.id - 1);
  }
};

watch(
  () => route.params.name,
  () => {
    loadPokemon();
  },
  { immediate: true },
);
</script>

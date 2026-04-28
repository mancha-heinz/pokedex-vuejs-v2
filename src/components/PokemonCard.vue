<template>
  <div class="col-6 col-md-3 col-lg-2 mb-3">
    <div class="card text-center position-relative h-100">
      <!-- favorito -->
      <button
        class="btn btn-sm position-absolute top-0 end-0 m-2"
        @click.stop="toggle"
      >
        <i :class="isFav ? 'bi bi-star-fill text-warning' : 'bi bi-star'"></i>
      </button>

      <!-- image -->
      <img
        :src="imageUrl"
        class="card-img-top p-3"
        style="height: 120px; object-fit: contain"
      />

      <div class="card-body" @click="goToDetail">
        <h6 class="text-capitalize">
          {{ pokemon.name }}
        </h6>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useFavoritesStore } from "../store/favoritesStore";

const props = defineProps(["pokemon"]);
const router = useRouter();
const store = useFavoritesStore();

const isFav = computed(() => store.isFavorite(props.pokemon.name));

const toggle = () => {
  store.toggleFavorite(props.pokemon);
};

const getIdFromUrl = (url) => {
  const parts = url.split("/").filter(Boolean);
  const last = parts[parts.length - 1];

  // se já for número → ok
  if (!isNaN(last)) return last;

  // se for nome → fallback usando nome
  return null;
};

const imageUrl = computed(() => {
  if (!props.pokemon?.url) return "";

  const parts = props.pokemon.url.split("/").filter(Boolean);
  const id = parts[parts.length - 1];

  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
});

const goToDetail = () => {
  router.push({
    name: "pokemon",
    params: { name: props.pokemon.name },
  });
};
</script>

<script setup>
import { useFavoritesStore } from "./store/favoritesStore";
import { onMounted } from "vue";
import { useTheme } from "./composables/useTheme";

const favoritesStore = useFavoritesStore();
const { initTheme } = useTheme();

onMounted(() => {
  favoritesStore.load();
  initTheme();
});
</script>

<template>
  <router-view />
</template>

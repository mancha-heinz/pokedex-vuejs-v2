<template>
  <header class="navbar bg-body border-bottom px-3">
    <!-- botão mobile -->
    <button
      class="btn btn-outline-secondary d-lg-none me-2"
      @click="$emit('toggleSidebar')"
    >
      ☰
    </button>

    <span class="navbar-brand">Pokédex</span>

    <!-- busca -->
    <form class="d-none d-md-flex ms-3" @submit.prevent="submitSearch">
      <input
        v-model="search"
        class="form-control"
        type="search"
        placeholder="Buscar Pokémon..."
      />
    </form>

    <div class="ms-auto d-flex align-items-center gap-2">
      <!-- busca mobile -->
      <button
        class="btn btn-outline-secondary d-md-none"
        @click="toggleMobileSearch"
      >
        🔍
      </button>

      <ThemeToggle />
    </div>
  </header>

  <!-- busca mobile expandida -->
  <div v-if="showMobileSearch" class="p-2 border-bottom">
    <input
      v-model="search"
      @keyup.enter="submitSearch"
      class="form-control"
      placeholder="Buscar Pokémon..."
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import ThemeToggle from "./ThemeToggle.vue";

const router = useRouter();

const search = ref("");
const showMobileSearch = ref(false);

const submitSearch = () => {
  if (!search.value) return;

  router.push(`/pokemon/${search.value.toLowerCase()}`);
  search.value = "";
  showMobileSearch.value = false;
};

const toggleMobileSearch = () => {
  showMobileSearch.value = !showMobileSearch.value;
};
</script>

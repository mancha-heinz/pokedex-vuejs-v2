<template>
  <div class="d-flex">
    <!-- Sidebar -->
    <AppSidebar :isOpen="sidebarOpen" @close="sidebarOpen = false" />

    <!-- Conteúdo -->
    <div class="flex-grow-1">
      <!-- Header -->
      <AppHeader @toggleSidebar="sidebarOpen = !sidebarOpen" />

      <!-- Página -->
      <main class="p-3">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import AppHeader from "../components/AppHeader.vue";
import AppSidebar from "../components/AppSidebar.vue";

const sidebarOpen = ref(false);
</script>

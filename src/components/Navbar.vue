<template>
  <nav class="navbar navbar-expand-lg bg-body border-bottom">
    <div class="container-fluid">
      <span class="navbar-brand">Pokédex</span>

      <div class="ms-auto">
        <ThemeToggle />
      </div>
    </div>
  </nav>
</template>

<script setup>
import ThemeToggle from "../composables/ThemeToggle.vue";
</script>

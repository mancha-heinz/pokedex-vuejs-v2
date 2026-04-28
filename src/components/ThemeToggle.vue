<template>
  <button class="btn btn-outline-secondary" @click="toggleTheme">
    <span v-if="theme === 'dark'">🌙 Dark</span>
    <span v-else>☀️ Light</span>
  </button>
</template>

<script setup>
import { useTheme } from "../composables/useTheme";

const { theme, toggleTheme } = useTheme();
</script>

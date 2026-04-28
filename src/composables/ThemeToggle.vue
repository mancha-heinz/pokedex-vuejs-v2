<template>
  <button class="btn btn-outline-light" @click="toggleTheme">
    <span v-if="theme === 'dark'">🌙 Dark</span>
    <span v-else>☀️ Light</span>
  </button>
</template>

<script setup>
import { useTheme } from './useTheme'

const { theme, toggleTheme } = useTheme()
</script>
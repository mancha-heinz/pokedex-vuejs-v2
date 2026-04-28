<template>
  <!-- overlay mobile -->
  <div
    v-if="isOpen"
    class="offcanvas-backdrop fade show d-lg-none"
    @click="$emit('close')"
  ></div>

  <!-- sidebar -->
  <aside
    class="bg-body border-end p-3 position-fixed position-lg-static vh-100"
    :class="['sidebar', isOpen ? 'show' : '']"
  >
    <h5 class="mb-4">Pokédex</h5>

    <ul class="nav nav-pills flex-column gap-2">
      <li class="nav-item">
        <router-link
          to="/"
          class="nav-link d-flex align-items-center gap-2"
          :class="{ active: isActive('/') }"
          @click="$emit('close')"
        >
          <i class="bi bi-speedometer2"></i>
          Dashboard
        </router-link>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { useRoute } from "vue-router";

defineProps({
  isOpen: Boolean,
});

const route = useRoute();

const isActive = (path) => {
  return route.path === path;
};
</script>

<style scoped>
.sidebar {
  width: 250px;
  left: -250px;
  top: 0;
  transition: all 0.3s;
  z-index: 1040;
}

.sidebar.show {
  left: 0;
}

.nav-link.active {
  background-color: var(--bs-primary);
  color: #fff !important;
}

@media (min-width: 992px) {
  .sidebar {
    left: 0 !important;
  }
}
</style>

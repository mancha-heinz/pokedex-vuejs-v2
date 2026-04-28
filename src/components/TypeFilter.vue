<template>
  <select class="form-select mb-3" @change="emitFilter">
    <option value="">Todos os tipos</option>
    <option v-for="type in types" :key="type.name" :value="type.name">
      {{ type.name }}
    </option>
  </select>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getTypes } from "../services/api";

const emit = defineEmits(["filter"]);
const types = ref([]);

const emitFilter = (e) => {
  emit("filter", e.target.value);
};

onMounted(async () => {
  const res = await getTypes();
  types.value = res.data.results;
});
</script>

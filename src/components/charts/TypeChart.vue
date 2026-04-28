<template>
  <canvas ref="canvas"></canvas>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import Chart from "chart.js/auto";

const props = defineProps({
  pokemons: Array,
});

const canvas = ref(null);
let chartInstance = null;

const generateData = async () => {
  const typeCount = {};

  for (const p of props.pokemons) {
    const res = await fetch(p.url);
    const data = await res.json();

    data.types.forEach((t) => {
      const name = t.type.name;
      typeCount[name] = (typeCount[name] || 0) + 1;
    });
  }

  return {
    labels: Object.keys(typeCount),
    values: Object.values(typeCount),
  };
};

const renderChart = async () => {
  if (!props.pokemons.length) return;

  const { labels, values } = await generateData();

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(canvas.value, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          label: "Tipos",
          data: values,
        },
      ],
    },
  });
};

onMounted(renderChart);
watch(() => props.pokemons, renderChart);
</script>

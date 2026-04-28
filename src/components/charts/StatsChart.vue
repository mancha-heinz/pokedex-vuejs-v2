<template>
  <canvas ref="canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import Chart from "chart.js/auto";

const props = defineProps({
  pokemons: Array,
});

const canvas = ref(null);
let chartInstance = null;

const renderChart = async () => {
  if (!props.pokemons.length) return;

  const totals = {
    hp: 0,
    attack: 0,
    defense: 0,
    "special-attack": 0,
    "special-defense": 0,
    speed: 0,
  };

  let count = 0;

  for (const p of props.pokemons) {
    const res = await fetch(p.url);
    const data = await res.json();

    data.stats.forEach((s) => {
      totals[s.stat.name] += s.base_stat;
    });

    count++;
  }

  const averages = Object.keys(totals).map((k) =>
    Math.round(totals[k] / count),
  );

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(canvas.value, {
    type: "bar",
    data: {
      labels: Object.keys(totals),
      datasets: [
        {
          label: "Média de Stats",
          data: averages,
        },
      ],
    },
  });
};

onMounted(renderChart);
watch(() => props.pokemons, renderChart);
</script>

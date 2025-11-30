<template>
  <div>
    <apexchart
      width="100%"
      type="line"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const series = ref([
  {
    name: "Maize Price",
    data: [250, 260, 270, 300, 320, 340] // sample values
  }
]);

const chartOptions = ref({
  chart: {
    id: "price-history"
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  },
  stroke: {
    curve: "smooth"
  },
  markers: {
    size: 4
  },
  colors: ["#2563eb"], // blue
});
</script>

<style scoped>
</style>

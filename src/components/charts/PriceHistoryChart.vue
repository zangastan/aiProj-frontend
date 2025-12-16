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
import { ref, watch, computed } from "vue";

const props = defineProps({
  prices: {
    type: Object,
    required: true,
    default: () => ({ dates: [], prices: [] })
  }
});

const series = ref([{
  name: "Price (MK)",
  data: []
}]);

const chartOptions = ref({
  chart: {
    id: "price-history",
    toolbar: { show: false }
  },
  xaxis: {
    categories: []
  },
  stroke: {
    curve: "smooth",
    width: 3
  },
  markers: {
    size: 4
  },
  colors: ["#d97706"], // amber-600
  grid: {
    borderColor: '#f3f4f6'
  },
  dataLabels: {
    enabled: false
  },
  tooltip: {
    y: {
      formatter: function (val) {
        return "MK " + val.toLocaleString();
      }
    }
  }
});

// Watch for changes in props to update chart
watch(() => props.prices, (newData) => {
  if (newData && newData.dates && newData.prices) {
    // Update series data
    series.value = [{
      name: "Price (MK)",
      data: newData.prices
    }];
    
    // Update x-axis categories
    chartOptions.value = {
      ...chartOptions.value,
      xaxis: {
        categories: newData.dates
      }
    };
  }
}, { immediate: true, deep: true });
</script>

<style scoped>
</style>

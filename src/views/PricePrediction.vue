<template>
  <div class="w-full max-w-md mx-auto mt-10">
    <h1 class="mb-6 text-lg font-semibold text-amber-900">Price Summary Predictions</h1>
    <!-- Top Section: Item Select + Prediction Summary -->
    <div class="flex flex-row w-full gap-5 md:flex-row">

      <!-- Select Item -->
      <div class="flex-1 p-5 bg-white/60 rounded-xl shadow-md backdrop-blur">
        <h4 class="mb-3 text-lg font-semibold text-amber-900">Select Item</h4>

        <select
          v-model="form.item"
          class="w-full px-3 py-2 bg-white border border-amber-900 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-700"
        >
          <option disabled value="">-- Choose Item --</option>
          <option value="Rice">Rice</option>
          <option value="Maize">Maize</option>
          <option value="Sugar">Sugar</option>
        </select>
      </div>

      <!-- Prediction Summary -->
      <div class="flex-1 p-5 bg-white/60 rounded-xl shadow-md backdrop-blur">
        <h4 class="text-lg font-semibold text-amber-900">Prediction Summary</h4>

        <div class="flex flex-col mt-4 text-gray-700 gap-2">
          <p class="font-medium">Expected Increase:</p>
          <p class="text-xl font-bold text-red-600">
            {{ predictionSummary }}
          </p>
        </div>
      </div>
    </div>

    <!-- Historical Price Chart Section -->
    <div class="mt-10 p-5 bg-white/70 rounded-xl shadow-md">
      <h4 class="mb-3 text-lg font-semibold text-amber-900">
        Historical Price Trend
      </h4>

      <PriceHistoryChart :prices="dummyChartData" />
    </div>

<!-- INSIGHT PANEL -->
<div class="max-w-md mb-7 p-5 m-auto bg-white/50 rounded-xl shadow-md mt-10">

  <h2 class="mb-6 text-lg font-semibold text-amber-900">Item Insights</h2>

  <!-- Recent Prices -->
  <div class="flex justify-between mb-4">
    <div>
      <p class="text-gray-500 text-sm">Last Month</p>
      <p class="text-lg font-bold">{{ insights.lastMonth }} MK</p>
    </div>
    <div>
      <p class="text-gray-500 text-sm">This Month</p>
      <p class="text-lg font-bold">{{ insights.thisMonth }} MK</p>
    </div>
    <div>
      <p class="text-gray-500 text-sm">Change</p>
      <p
        class="text-lg font-bold"
        :class="insights.change > 0 ? 'text-red-600' : 'text-green-600'"
      >
        {{ insights.change }}%
      </p>
    </div>
  </div>

  <!-- Volatility Badge -->
  <div class="mb-4">
    <p class="text-sm text-gray-600 mb-1">Price Volatility</p>
    <span
      class="px-3 py-1 rounded-full text-white text-sm"
      :class="{
        'bg-green-600': insights.volatility === 'Low',
        'bg-yellow-500': insights.volatility === 'Medium',
        'bg-red-600': insights.volatility === 'High'
      }"
    >
      {{ insights.volatility }}
    </span>
  </div>

  <!-- Market Comparison -->
  <div class="mb-4">
    <p class="text-sm text-gray-600 mb-2">Market Comparison</p>
    <ul class="text-sm">
      <li class="flex justify-between border-b py-1">
        <span>Lilongwe</span>
        <span>{{ insights.markets.Lilongwe }} MK</span>
      </li>
      <li class="flex justify-between border-b py-1">
        <span>Blantyre</span>
        <span>{{ insights.markets.Blantyre }} MK</span>
      </li>
      <li class="flex justify-between border-b py-1">
        <span>Mzuzu</span>
        <span>{{ insights.markets.Mzuzu }} MK</span>
      </li>
    </ul>
  </div>

  <!-- Recommendation -->
  <div class="p-3 rounded-lg bg-amber-100 text-amber-900 text-sm">
    <p class="font-semibold mb-1">Recommendation</p>
    <p>{{ insights.recommendation }}</p>
  </div>
</div>

  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import PriceHistoryChart from "../components/charts/PriceHistoryChart.vue";

const form = ref({
  item: "",
});

// ---------------------------------------------
// Dummy PREDICTION SUMMARY DATA
// ---------------------------------------------
const predictionData = {
  Rice: "12% next month",
  Maize: "8% next month",
  Sugar: "5% next month",
};

// Auto-update prediction when item changes
const predictionSummary = computed(() => {
  if (!form.value.item) return "--";
  return predictionData[form.value.item];
});

// ---------------------------------------------
// Dummy EXPENSE LIST DATA
// ---------------------------------------------
const expenses = ref([
  { category: "Food", item: "Rice", amount: 2500, date: "2024-01-10" },
  { category: "Health", item: "Panadol", amount: 1500, date: "2024-01-12" },
  { category: "Transport", item: "Fuel", amount: 5000, date: "2024-01-16" },
  { category: "Food", item: "Maize", amount: 2000, date: "2024-02-03" },
]);

// ---------------------------------------------
// Dummy CHART DATA (passed into PriceHistoryChart)
// ---------------------------------------------
const dummyChartData = ref({
  dates: ["Jan", "Feb", "Mar", "Apr", "May"],
  prices: [250, 260, 270, 290, 310],
});

const insights = ref({
  lastMonth: 260,
  thisMonth: 275,
  change: 5.7,
  volatility: "Medium",
  markets: {
    Lilongwe: 275,
    Blantyre: 280,
    Mzuzu: 270
  },
  recommendation: "Prices are rising. It is better to buy now before next month's increase."
});

</script>

<template>
  <div class="w-full max-w-md mx-auto mt-6 p-4">

    <!-- Page Title -->
    <!-- <h1 class="mb-6 text-xl md:text-2xl font-semibold text-amber-700 text-center">
      Price Summary Predictions
    </h1> -->

    <!-- Top Section: Item Select + Prediction Summary -->
    <div class="flex flex-row gap-5 md:flex-row">

      <!-- Select Item -->
      <div class="flex-1 p-4 bg-white/70 rounded-xl shadow-md backdrop-blur-md">
        <h4 class="mb-3 text-lg font-semibold text-amber-900">Select Item</h4>

        <select
          v-model="form.item"
          class="w-full px-3 py-2 bg-white border border-amber-900 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option disabled value="">-- Choose Item --</option>
          <option value="Rice">Rice</option>
          <option value="Maize">Maize</option>
          <option value="Sugar">Sugar</option>
        </select>
      </div>

      <!-- Prediction Summary -->
      <div class="flex-1 p-4 bg-amber-100/90 rounded-xl shadow-md backdrop-blur-md">
        <h4 class="text-md font-semibold text-amber-900">Prediction Summary</h4>

        <div class="flex flex-col mt-4 text-gray-700 gap-2">
          <p class="font-medium text-sm md:text-sm">Expected Increase</p>
          <p class="text-xl md:text-2xl font-bold text-amber-700">
            {{ predictionSummary }}
          </p>
        </div>
      </div>
    </div>

    <!-- Historical Price Chart Section -->
    <div class="mt-8 p-4 bg-white/70 rounded-xl shadow-md">
      <h4 class="mb-3 text-lg font-semibold text-amber-900 text-center md:text-left">
        Historical Price Trend
      </h4>

      <PriceHistoryChart :prices="dummyChartData" />
    </div>

    <!-- Insight Panel -->
    <div class="mt-8 max-w-md m-auto p-4 bg-white/70 rounded-xl shadow-md">

      <h2 class="mb-4 text-lg md:text-xl font-semibold text-amber-900 text-center">
        Item Insights
      </h2>

      <!-- Recent Prices -->
      <div class="flex justify-between mb-4 flex-wrap gap-4 text-center">
        <div class="flex-1">
          <p class="text-gray-500 text-sm md:text-base">Last Month</p>
          <p class="text-lg md:text-xl font-bold">{{ insights.lastMonth }} MK</p>
        </div>
        <div class="flex-1">
          <p class="text-gray-500 text-sm md:text-base">This Month</p>
          <p class="text-lg md:text-xl font-bold">{{ insights.thisMonth }} MK</p>
        </div>
        <div class="flex-1">
          <p class="text-gray-500 text-sm md:text-base">Change</p>
          <p
            class="text-lg md:text-xl font-bold"
            :class="insights.change > 0 ? 'text-red-600' : 'text-green-600'"
          >
            {{ insights.change }}%
          </p>
        </div>
      </div>

      <!-- Volatility Badge -->
      <div class="mb-4 text-center">
        <p class="text-sm md:text-base text-gray-600 mb-1">Price Volatility</p>
        <span
          class="px-3 py-1 rounded-full text-white text-sm md:text-base"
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
        <p class="text-sm md:text-base text-gray-600 mb-2">Market Comparison</p>
        <ul class="text-sm md:text-base">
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
      <div class="p-3 rounded-lg bg-amber-100 text-amber-900 text-sm md:text-base">
        <p class="font-semibold mb-1">Recommendation</p>
        <p>{{ insights.recommendation }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import PriceHistoryChart from "../components/charts/PriceHistoryChart.vue";

const form = ref({ item: "" });

// Dummy prediction summary data
const predictionData = { Rice: "12% next month", Maize: "8% next month", Sugar: "5% next month" };

// Auto-update prediction when item changes
const predictionSummary = computed(() => form.value.item ? predictionData[form.value.item] : "--");

// Dummy chart data
const dummyChartData = ref({ dates: ["Jan", "Feb", "Mar", "Apr", "May"], prices: [250, 260, 270, 290, 310] });

// Dummy insights data
const insights = ref({
  lastMonth: 260,
  thisMonth: 275,
  change: 5.7,
  volatility: "Medium",
  markets: { Lilongwe: 275, Blantyre: 280, Mzuzu: 270 },
  recommendation: "Prices are rising. It is better to buy now before next month's increase."
});
</script>

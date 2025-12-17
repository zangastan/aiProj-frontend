<template>
  <div class="w-full max-w-4xl mx-auto p-4">
    <!-- Header -->
    <div class="mb-8 text-center">
      <h1 class="text-3xl font-bold text-amber-900">Food Price Prediction Engine</h1>
      <p class="text-gray-600 mt-2">forecasts for food prices in your market.</p>
    </div>

    <!-- Controls Section -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <!-- Market Selector -->
      <div class="bg-[#ffefd4] p-6 rounded-2xl shadow-md border-l-4 border-amber-500">
        <label class="block text-sm font-bold text-gray-700 mb-2">Select Market (City)</label>
        <select 
          v-model="selectedMarket" 
          @change="fetchPrediction"
          class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"
        >
          <option v-for="market in markets" :key="market" :value="market">{{ market }}</option>
        </select>
      </div>

      <!-- Commodity Selector -->
      <div class="bg-white p-6 rounded-2xl shadow-md border-l-4 border-green-500">
        <label class="block text-sm font-bold text-gray-700 mb-2">Select Food Item</label>
        <select 
          v-model="selectedItem" 
          @change="fetchPrediction"
          class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-gray-50"
        >
          <option v-for="item in commodities" :key="item" :value="item">{{ item }}</option>
        </select>
      </div>
    </div>

    <!-- Main Content -->
    <div v-if="loading" class="text-center py-20">
      <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-600 mx-auto mb-4"></div>
      <p class="text-gray-600 font-medium">Analyzing market data...</p>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left Column: Prediction Card -->
      <div class="lg:col-span-1 space-y-6">
        <div class="bg-gradient-to-br from-amber-900 to-amber-800 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
          <div class="relative z-10">
            <h3 class="text-amber-200 text-sm font-bold uppercase tracking-wider mb-1">Forecast</h3>
            <h2 class="text-3xl font-bold mb-4">{{ selectedItem }}</h2>
            
            <div class="flex justify-between items-end mb-6">
              <div>
                <p class="text-amber-200 text-xs mb-1">Current Price</p>
                <p class="text-2xl font-bold">MK {{ prediction?.current_price?.toLocaleString() }}</p>
              </div>
              <div class="text-right">
                <p class="text-amber-200 text-xs mb-1">Predicted (30 Days)</p>
                <p class="text-2xl font-bold">MK {{ prediction?.predicted_price?.toLocaleString() }}</p>
              </div>
            </div>

            <div class="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm">Expected Change</span>
                <span 
                  class="font-bold text-lg"
                  :class="prediction?.predicted_increase > 0 ? 'text-red-300' : 'text-green-300'"
                >
                  {{ prediction?.predicted_increase > 0 ? '↑' : '↓' }} {{ Math.abs(prediction?.predicted_increase) }}%
                </span>
              </div>
              <div class="w-full bg-black/20 rounded-full h-2">
                <div class="bg-amber-400 h-2 rounded-full" :style="`width: ${prediction?.confidence * 100}%`"></div>
              </div>
              <p class="text-xs text-amber-200 mt-2 text-right">{{ (prediction?.confidence * 100).toFixed(0) }}% Confidence</p>
            </div>
          </div>
        </div>

        <!-- Volatility Indicator -->
        <div class="bg-white p-6 rounded-2xl shadow-md">
          <h3 class="font-bold text-gray-800 mb-4">Market Volatility</h3>
          <div class="flex items-center gap-4">
            <div 
              class="h-12 w-12 rounded-full flex items-center justify-center text-2xl"
              :class="getVolatilityColor(prediction?.predicted_increase)"
            >
              {{ getVolatilityIcon(prediction?.predicted_increase) }}
            </div>
            <div>
              <p class="font-bold text-gray-800">{{ getVolatilityLabel(prediction?.predicted_increase) }}</p>
              <p class="text-sm text-gray-500">Based on historical fluctuations</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Historical Chart -->
      <div class="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md">
        <h3 class="font-bold text-gray-800 mb-6 flex justify-between items-center">
          <span>Price Trend History</span>
          <span class="text-sm font-normal text-gray-500">Last 12 Months</span>
        </h3>
        <div class="h-80">
          <PriceHistoryChart v-if="chartData.dates.length > 0" :prices="chartData" />
          <div v-else class="h-full flex items-center justify-center text-gray-400">
            No historical data available for this selection.
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import PriceHistoryChart from "../components/charts/PriceHistoryChart.vue";
import api from "../api";

const loading = ref(true);
const markets = ref([ "Lilongwe" , "Mzuzu" , "Zomba Boma" , "Nkhatabay Boma" , "Nsanje Boma"]);
const commodities = ref(["Maize" , "Rice" , "Sugar" , "Potatoes" , "Onions"]);
const selectedMarket = ref("Lilongwe");
const selectedItem = ref("Maize");
const prediction = ref(null);
const chartData = ref({ dates: [], prices: [] });

const fetchOptions = async () => {
  try {
    const [marketsRes, commoditiesRes] = await Promise.all([
      api.get('/ai/markets'),
      api.get('/ai/commodities')
    ]);
    // markets.value = marketsRes.data;
    // Lilongwe , Mzuzu , Zomba Boma , Nkhatabay Boma , Nsanje Boma
    //commodities.value = commoditiesRes.data;
    // Maize , Rice , Sugar , Potatoes , Onions
    // Set defaults if available
    if (markets.value.includes("Lilongwe")) selectedMarket.value = "Lilongwe";
    if (commodities.value.includes("Maize")) selectedItem.value = "Maize";
    
  } catch (err) {
    console.error("Error fetching options:", err);
  }
};

const fetchPrediction = async () => {
  if (!selectedItem.value || !selectedMarket.value) return;
  
  loading.value = true;
  try {
    // 1. Get Prediction
    const predRes = await api.get(`/ai/predictions/${selectedItem.value}?market=${selectedMarket.value}`);
    prediction.value = predRes.data;

    // 2. Get Historical Data
    const histRes = await api.get(`/ai/prices/historical/${selectedItem.value}?market=${selectedMarket.value}`);
    chartData.value = histRes.data;

  } catch (err) {
    console.error("Error fetching prediction data:", err);
    chartData.value = { dates: [], prices: [] };
  } finally {
    loading.value = false;
  }
};

// Helpers for Volatility UI
const getVolatilityLabel = (increase) => {
  if (!increase) return "Stable";
  const abs = Math.abs(increase);
  if (abs < 2) return "Stable";
  if (abs < 5) return "Moderate";
  return "High Volatility";
};

const getVolatilityColor = (increase) => {
  const label = getVolatilityLabel(increase);
  if (label === "Stable") return "bg-green-100 text-green-600";
  if (label === "Moderate") return "bg-yellow-100 text-yellow-600";
  return "bg-red-100 text-red-600";
};

const getVolatilityIcon = (increase) => {
  const label = getVolatilityLabel(increase);
  if (label === "Stable") return "🛡️";
  if (label === "Moderate") return "⚠️";
  return "⚡";
};

onMounted(async () => {
  await fetchOptions();
  await fetchPrediction();
});
</script>
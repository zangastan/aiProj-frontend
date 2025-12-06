<template>
  <div class="w-full max-w-7xl mx-auto mt-10 p-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
      <div>
        <h1 class="font-bold text-amber-900 text-4xl">AI Recommendations</h1>
        <p class="text-gray-600 mt-2 text-lg">Personalized financial insights powered by AI.</p>
      </div>
      <div class="mt-4 md:mt-0">
        <router-link
          to="/dashboard"
          class="px-6 py-2 bg-amber-100 text-amber-800 rounded-xl font-semibold hover:bg-amber-200 transition-colors"
        >
          ← Back to Dashboard
        </router-link>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
    </div>

    <!-- Content Grid -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left Column: Recommendations & Alerts -->
      <div class="lg:col-span-2 space-y-6">
        
        <!-- High Priority Alerts -->
        <div v-if="alerts.length > 0" class="space-y-4">
          <h2 class="text-xl font-bold text-amber-900 flex items-center gap-2">
            <span class="text-2xl">⚠️</span> Priority Alerts
          </h2>
          
          <div 
            v-for="(alert, index) in alerts" 
            :key="index"
            class="bg-white rounded-2xl shadow-md p-6 border-l-8 border-red-500 relative overflow-hidden"
          >
            <div class="absolute top-0 right-0 p-4 opacity-10">
              <span class="text-6xl">🚨</span>
            </div>
            <div class="relative z-10">
              <h3 class="text-lg font-bold text-gray-800 mb-2">{{ alert.title }}</h3>
              <p class="text-gray-600 mb-4">{{ alert.description }}</p>
              <div class="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-lg font-bold text-sm">
                {{ alert.savings }}
              </div>
            </div>
          </div>
        </div>

        <!-- Price Predictions -->
        <div v-if="predictions.length > 0" class="space-y-4">
          <h2 class="text-xl font-bold text-amber-900 flex items-center gap-2">
            <span class="text-2xl">📈</span> Price Trends
          </h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              v-for="(pred, index) in predictions" 
              :key="index"
              class="bg-white rounded-2xl shadow-md p-6 border-l-8 border-blue-500"
            >
              <h3 class="text-lg font-bold text-gray-800 mb-1">{{ pred.title }}</h3>
              <p class="text-gray-600 text-sm mb-3">{{ pred.description }}</p>
              <div class="flex justify-between items-center">
                <span class="text-blue-600 font-bold">{{ pred.savings }}</span>
                <span class="text-xs text-gray-400">AI Confidence: High</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Savings Opportunities -->
        <div v-if="opportunities.length > 0" class="space-y-4">
          <h2 class="text-xl font-bold text-amber-900 flex items-center gap-2">
            <span class="text-2xl">💡</span> Savings Opportunities
          </h2>
          
          <div 
            v-for="(opp, index) in opportunities" 
            :key="index"
            class="bg-white rounded-2xl shadow-md p-6 border-l-8 border-green-500"
          >
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">{{ opp.title }}</h3>
                <p class="text-gray-600 mb-3">{{ opp.description }}</p>
              </div>
              <span class="text-3xl">💰</span>
            </div>
            <div class="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-lg font-bold text-sm">
              Potential Impact: {{ opp.savings }}
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="recommendations.length === 0" class="bg-white rounded-2xl shadow-md p-10 text-center">
          <span class="text-6xl mb-4 block">🧘</span>
          <h3 class="text-xl font-bold text-gray-800 mb-2">No Recommendations Yet</h3>
          <p class="text-gray-500">
            Start tracking your income and expenses to get personalized AI insights.
          </p>
          <router-link 
            to="/expenses"
            class="inline-block mt-6 px-6 py-2 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors"
          >
            Go to Expenses
          </router-link>
        </div>

      </div>

      <!-- Right Column: Financial Health & Tips -->
      <div class="space-y-6">
        
        <!-- Financial Health Score -->
        <div class="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-lg p-6 text-white">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
            <span>🏥</span> Financial Health
          </h2>
          
          <div class="flex justify-center mb-6">
            <div class="relative h-32 w-32 flex items-center justify-center">
              <svg class="h-full w-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  stroke-width="12"
                  fill="transparent"
                  class="text-indigo-900/50"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  stroke-width="12"
                  fill="transparent"
                  :stroke-dasharray="351.86"
                  :stroke-dashoffset="351.86 - (351.86 * health.score) / 100"
                  class="text-white transition-all duration-1000 ease-out"
                />
              </svg>
              <div class="absolute text-center">
                <span class="text-3xl font-bold block">{{ health.score }}</span>
                <span class="text-xs text-indigo-200">/ 100</span>
              </div>
            </div>
          </div>
          
          <div class="text-center mb-4">
            <h3 class="text-2xl font-bold">{{ health.status }}</h3>
            <p class="text-indigo-200 text-sm">Based on your savings & spending</p>
          </div>

          <div class="space-y-3 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div class="flex justify-between text-sm">
              <span class="text-indigo-200">Savings Rate</span>
              <span class="font-bold">{{ (health.savings_rate * 100).toFixed(1) }}%</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-indigo-200">Debt Ratio</span>
              <span class="font-bold">{{ (health.debt_ratio * 100).toFixed(1) }}%</span>
            </div>
          </div>
        </div>

        <!-- General Advice -->
        <div class="bg-white rounded-2xl shadow-md p-6 border-t-4 border-amber-500">
          <h2 class="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2">
            <span>🎓</span> Financial Tips
          </h2>
          
          <div class="space-y-4">
            <div 
              v-for="(tip, index) in advice" 
              :key="index"
              class="p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <div class="flex items-center gap-3 mb-2">
                <span class="text-2xl">{{ tip.icon }}</span>
                <h3 class="font-bold text-amber-900">{{ tip.title }}</h3>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">
                {{ tip.content }}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { baseUrl } from '../utils/baseUrl';

const loading = ref(true);
const recommendations = ref([]);
const health = ref({
  score: 0,
  status: 'Calculating...',
  savings_rate: 0,
  debt_ratio: 0
});
const advice = ref([]);

// Computed properties to categorize recommendations
const alerts = computed(() => 
  recommendations.value.filter(r => r.type === 'alert' || r.type === 'warning')
);

const predictions = computed(() => 
  recommendations.value.filter(r => r.type === 'prediction')
);

const opportunities = computed(() => 
  recommendations.value.filter(r => r.type === 'saving' || r.type === 'invest' || r.type === 'info')
);

const fetchData = async () => {
  try {
    const token = localStorage.getItem('access_token');
    const config = { headers: { Authorization: `Bearer ${token}` } };

    // Fetch Recommendations
    const recRes = await axios.get(`${baseUrl}/ai/recommendations`, config);
    recommendations.value = recRes.data;

    // Fetch Financial Health
    const healthRes = await axios.get(`${baseUrl}/ai/financial-health`, config);
    health.value = healthRes.data;

    // Fetch General Advice
    const adviceRes = await axios.get(`${baseUrl}/ai/advices`, config);
    advice.value = adviceRes.data;

  } catch (err) {
    console.error("Error fetching AI insights:", err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>

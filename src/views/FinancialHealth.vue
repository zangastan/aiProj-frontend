<template>
  <div class="w-full max-w-6xl mx-auto p-6">
    <div class="flex flex-col md:flex-row justify-between items-end mb-8">
      <div>
        <h1 class="text-4xl font-bold text-amber-900 mb-2">Financial Health</h1>
        <p class="text-gray-600 text-lg">A comprehensive view of your financial wellbeing.</p>
      </div>
      <div class="mt-4 md:mt-0 bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
        <span class="text-gray-500 font-medium">Health Score:</span>
        <span class="text-3xl font-bold" :class="getScoreColor(healthData.score)">{{ healthData.score }}/100</span>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <!-- Income vs Expenses Chart -->
      <div class="bg-white p-6 rounded-2xl shadow-lg">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Income vs Expenses (Last 6 Months)</h3>
        <apexchart type="bar" height="350" :options="incomeOptions" :series="incomeSeries"></apexchart>
      </div>

      <!-- Spending Breakdown Chart -->
      <div class="bg-white p-6 rounded-2xl shadow-lg">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Spending Breakdown</h3>
        <div v-if="spendingSeries.length > 0">
          <apexchart type="donut" height="350" :options="spendingOptions" :series="spendingSeries"></apexchart>
        </div>
        <div v-else class="h-64 flex items-center justify-center text-gray-400">
          No spending data available yet.
        </div>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      <div class="bg-white p-6 rounded-xl shadow-md border-b-4 border-blue-500">
        <p class="text-gray-500 text-sm font-medium uppercase mb-1">Net Worth</p>
        <h4 class="text-2xl font-bold text-gray-900">MK {{ healthData.net_worth?.toLocaleString() }}</h4>
        <p class="text-gray-400 text-sm mt-2">Total Assets - Liabilities</p>
      </div>
      
      <div class="bg-white p-6 rounded-xl shadow-md border-b-4 border-green-500">
        <p class="text-gray-500 text-sm font-medium uppercase mb-1">Savings Rate</p>
        <h4 class="text-2xl font-bold text-gray-900">{{ healthData.savings_rate }}%</h4>
        <p class="text-sm mt-2" :class="healthData.savings_rate >= 20 ? 'text-green-500' : 'text-amber-500'">
          Target: 20%
        </p>
      </div>

      <!-- <div class="bg-white p-6 rounded-xl shadow-md border-b-4 border-amber-500">
        <p class="text-gray-500 text-sm font-medium uppercase mb-1">Debt Ratio</p>
        <h4 class="text-2xl font-bold text-gray-900">{{ healthData.debt_ratio }}%</h4>
        <p class="text-green-500 text-sm mt-2">Low Impact</p>
      </div> -->

      <div class="bg-white p-6 rounded-xl shadow-md border-b-4 border-purple-500">
        <p class="text-gray-500 text-sm font-medium uppercase mb-1">Emergency Fund</p>
        <h4 class="text-2xl font-bold text-gray-900">Calculating...</h4>
        <p class="text-gray-400 text-sm mt-2">Target: 6 Months Expenses</p>
      </div>
    </div>

    <!-- Personalized Advice Section -->
    <div class="mb-12">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>💡</span> Personalized Advice
      </h2>
      
      <div v-if="recommendations.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="(rec, index) in recommendations" 
          :key="index"
          class="bg-white p-6 rounded-xl shadow-md border-l-4"
          :class="getRecBorderColor(rec.type)"
        >
          <div class="flex justify-between items-start mb-3">
            <span 
              class="px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider"
              :class="getRecBadgeColor(rec.type)"
            >
              {{ rec.type }}
            </span>
            <span class="text-2xl">{{ getRecIcon(rec.type) }}</span>
          </div>
          <h3 class="font-bold text-lg text-gray-900 mb-2">{{ rec.title }}</h3>
          <p class="text-gray-600 text-sm mb-4">{{ rec.description }}</p>
          <div class="pt-3 border-t border-gray-100 flex justify-between items-center">
            <span class="text-xs text-gray-500 font-medium">Potential Impact</span>
            <span class="font-bold text-green-600 text-sm">{{ rec.savings }}</span>
          </div>
        </div>
      </div>
      
      <div v-else class="bg-blue-50 p-8 rounded-xl text-center">
        <p class="text-blue-800 font-medium">Great job! Your finances look healthy. Keep tracking to get more insights.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import VueApexCharts from "vue3-apexcharts";
import api from '../api';

const apexchart = VueApexCharts;
const healthData = ref({
  score: 0,
  status: 'Calculating...',
  net_worth: 0,
  savings_rate: 0,
  debt_ratio: 0
});
const recommendations = ref([]);

// Chart Data
const incomeSeries = ref([]);
const spendingSeries = ref([]);
const spendingLabels = ref([]);

const incomeOptions = ref({
  chart: {
    type: 'bar',
    height: 350,
    toolbar: { show: false }
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '55%',
      borderRadius: 5
    },
  },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ['transparent'] },
  xaxis: {
    categories: [],
  },
  yaxis: { title: { text: 'Amount (MK)' } },
  fill: { opacity: 1 },
  colors: ['#10B981', '#EF4444'],
  tooltip: {
    y: {
      formatter: function (val) {
        return "MK " + val.toLocaleString()
      }
    }
  }
});

const spendingOptions = ref({
  chart: { type: 'donut' },
  labels: [],
  colors: ['#F59E0B', '#10B981', '#3B82F6', '#EF4444', '#8B5CF6', '#EC4899', '#6366F1'],
  responsive: [{
    breakpoint: 480,
    options: {
      chart: { width: 200 },
      legend: { position: 'bottom' }
    }
  }]
});

const fetchData = async () => {
  try {
    // 1. Health Score
    const healthRes = await api.get('/ai/financial-health');
    healthData.value = healthRes.data;

    // 2. Recommendations
    const recsRes = await api.get('/ai/recommendations');
    recommendations.value = recsRes.data;

    // 3. History for Bar Chart
    const historyRes = await api.get('/ai/financial-history');
    if (historyRes.data.categories.length > 0) {
      incomeOptions.value = {
        ...incomeOptions.value,
        xaxis: { categories: historyRes.data.categories }
      };
      incomeSeries.value = [
        { name: 'Income', data: historyRes.data.income },
        { name: 'Expenses', data: historyRes.data.expenses }
      ];
    }

    // 4. Breakdown for Donut Chart
    const breakdownRes = await api.get('/expenses/by-category');
    const categories = Object.keys(breakdownRes.data);
    const amounts = Object.values(breakdownRes.data);
    
    if (categories.length > 0) {
      spendingSeries.value = amounts;
      spendingOptions.value = {
        ...spendingOptions.value,
        labels: categories
      };
    }

  } catch (error) {
    console.error("Failed to fetch financial data:", error);
  }
};

onMounted(() => {
  fetchData();
});

// Helpers
const getScoreColor = (score) => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-blue-600';
  if (score >= 40) return 'text-amber-600';
  return 'text-red-600';
};

const getRecBorderColor = (type) => {
  const colors = {
    alert: 'border-red-500',
    warning: 'border-amber-500',
    prediction: 'border-blue-500',
    saving: 'border-green-500',
    invest: 'border-purple-500',
    info: 'border-gray-400'
  };
  return colors[type] || 'border-gray-400';
};

const getRecBadgeColor = (type) => {
  const colors = {
    alert: 'bg-red-100 text-red-700',
    warning: 'bg-amber-100 text-amber-700',
    prediction: 'bg-blue-100 text-blue-700',
    saving: 'bg-green-100 text-green-700',
    invest: 'bg-purple-100 text-purple-700',
    info: 'bg-gray-100 text-gray-700'
  };
  return colors[type] || 'bg-gray-100 text-gray-700';
};

const getRecIcon = (type) => {
  const icons = {
    alert: '🚨',
    warning: '⚠️',
    prediction: '🔮',
    saving: '💰',
    invest: '📈',
    info: 'ℹ️'
  };
  return icons[type] || 'ℹ️';
};
</script>

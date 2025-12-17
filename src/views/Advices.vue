<template>
  <div class="w-full max-w-5xl mx-auto mt-16 p-6">
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold text-amber-900 mb-4">Financial Wisdom</h1>
      <p class="text-gray-600 text-lg max-w-2xl mx-auto">Expert advice and practical tips to help you master your personal finances and build long-term wealth.</p>
    </div>

    <div class="space-y-6">
      <div v-if="isLoadingPage" class="flex flex-col justify-center items-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      <div>Loading advices</div>
    </div>

      <div v-if="!isLoadingPage" v-for="(advice, index) in advices" :key="index" 
           class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div class="md:flex">
          <div class="md:w-1/3 bg-amber-900/10 flex items-center justify-center p-8">
            <span class="text-6xl">{{ advice.icon }}</span>
          </div>
          <div class="p-8 md:w-2/3">
            <div class="uppercase tracking-wide text-sm text-amber-600 font-bold mb-2">{{ advice.category }}</div>
            <h2 class="block mt-1 text-2xl leading-tight font-bold text-gray-900 mb-4">{{ advice.title }}</h2>
            <p class="text-gray-600 mb-6">{{ advice.content }}</p>
            <button class="text-amber-700 font-semibold hover:text-amber-900 flex items-center gap-2 group">
              Read full article 
              <span class="transform group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../api';

const advices = ref([]);
const isLoadingPage = ref(false)
onMounted(async () => {
  isLoadingPage.value = true;
  try {
    const response = await api.get('/ai/advices');
    advices.value = response.data;
    isLoadingPage.value = false;
  } catch (error) {
    console.error("Failed to fetch advices:", error);
  }
});
</script>

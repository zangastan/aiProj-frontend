<template>
  <div class="w-full max-w-7xl mx-auto p-6">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10"
    >
      <div>
        <h1 class="font-bold text-amber-900 text-4xl">
          Welcome back, {{ user.full_name || "User" }}
        </h1>
        <p class="text-gray-600 mt-2 text-lg">
          Here's what's happening with your finances today.
        </p>
      </div>
      <div class="mt-4 md:mt-0">
        <router-link
          to="/expenses"
          class="text-white px-8 py-3 rounded-xl font-bold transition-all"
        >
          <span class="bg-amber-600 p-2 rounded-md cursor-pointer"
            >Update Income</span
          >
        </router-link>
      </div>
    </div>

    <!-- Main Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <div
        class="p-6 bg-[#ffefd4] rounded-2xl shadow-md border-b-4 border-amber-500"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <p class="text-gray-500 font-medium text-sm uppercase">
              Total Balance
            </p>
            <h3 class="text-3xl font-bold text-gray-800">
              {{ formattedBalance }}
            </h3>
          </div>
          <div class="p-2 bg-amber-100 rounded-lg text-amber-600">
            <span class="text-xl">💰</span>
          </div>
        </div>
        <p class="text-green-600 text-sm font-medium flex items-center">
          <span class="bg-green-100 p-1 rounded-md mr-2">↑ Active</span> this
          month
        </p>
      </div>
      <!--here -->
      <div
        class="bg-[#ffefd4] p-6 rounded-2xl shadow-md border-b-4 border-red-500"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <p class="text-gray-500 font-medium text-sm uppercase">
              Monthly Expenses
            </p>
            <h3 class="text-3xl font-bold text-gray-800">
              {{ formattedMonthlyExpenses }}
            </h3>
          </div>
          <div class="p-2 bg-red-100 rounded-lg text-red-600">
            <span class="text-xl">📉</span>
          </div>
        </div>
        <p class="text-gray-500 text-sm font-medium flex items-center">
          <span class="bg-gray-100 p-1 rounded-md mr-2">{{
            stats.expenses
          }}</span>
          total transactions
        </p>
      </div>
      <!--here -->
      <div
        class="bg-[#ffefd4] p-6 rounded-2xl shadow-md border-b-4 border-green-500"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <p class="text-gray-500 font-medium text-sm uppercase">
              Financial Health
            </p>
            <h3 class="text-3xl font-bold text-gray-800">
              {{ financialHealth.score }}/100
            </h3>
          </div>
          <div class="p-2 bg-green-100 rounded-lg text-green-600">
            <span class="text-xl">❤️</span>
          </div>
        </div>
        <router-link
          to="/recommendations"
          class="text-green-600 text-sm font-bold hover:underline"
          >View Report →</router-link
        >
      </div>
      <!--here -->
      <div
        class="bg-[#ffefd4] p-6 rounded-2xl shadow-md border-b-4 border-blue-500"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <p class="text-grey-500 font-medium text-sm uppercase">
              Savings Rate
            </p>
            <h3 class="text-3xl font-bold text-gray-800">
              {{ financialHealth.savings_rate }}%
            </h3>
          </div>
          <div class="p-2 bg-blue-100 rounded-lg text-blue-600">
            <span class="text-xl">🎯</span>
          </div>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <div
            class="bg-blue-600 h-2.5 rounded-full"
            :style="`width: ${financialHealth.savings_rate}%`"
          ></div>
        </div>
      </div>

      <!-- Quick Actions & Insights here -->
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Recent Transactions -->
      <div class="lg:col-span-2 bg-amber-900/40 rounded-2xl shadow-md p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold text-amber-900">Recent Transactions</h2>
          <router-link
            to="/expenses"
            class="text-amber-600 font-semibold hover:text-amber-800"
            >View All</router-link
          >
        </div>

        <div v-if="recentTransactions.length > 0" class="space-y-4">
          <div
            v-for="(tx, i) in recentTransactions"
            :key="i"
            class="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                :class="tx.iconBg"
              >
                {{ tx.icon }}
              </div>
              <div>
                <p class="font-bold text-gray-800">{{ tx.title }}</p>
                <p class="text-xs text-gray-500">
                  {{ tx.date }} • {{ tx.category }}
                </p>
              </div>
            </div>
            <span class="font-bold text-gray-800">
              MK {{ Math.abs(tx.amount).toLocaleString() }}
            </span>
          </div>
        </div>
        <div v-else class="text-center py-10 text-gray-500">
          No recent transactions found.
        </div>
      </div>

      <!-- Quick Actions & Insights -->
      <div class="space-y-6">
        <!-- AI Insight -->
        <div
          class="bg-[#916b47] rounded-2xl shadow-lg p-6 text-white relative overflow-hidden"
        >
          <div class="relative z-10">
            <div class="flex items-center gap-2 mb-3">
              <span
                class="bg-white/20 p-1 rounded text-xs font-bold uppercase tracking-wider"
                >Insight</span
              >
            </div>
            <h3 class="font-bold text-lg mb-2">Spending Alert</h3>
            <p class="text-amber-100 text-sm mb-4">{{ stats.ai_insight }}</p>
            <router-link
              to="/recommendations"
              class="bg-white text-amber-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-amber-50 transition-colors inline-block"
            >
              See Recommendations
            </router-link>
          </div>
          <!-- Decorative circle -->
          <div
            class="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full"
          ></div>
        </div>

        <!-- Quick Links -->
        <div class="bg-white/60 rounded-2xl shadow-md p-6">
          <h2 class="text-xl font-bold text-amber-900 mb-4">Quick Access</h2>
          <div class="grid grid-cols-2 gap-3">
            <router-link
              to="/prediction"
              class="p-3 rounded-xl bg-indigo-50 hover:bg-indigo-200 text-indigo-700 font-semibold text-center transition-colors"
            >
              <span class="block text-2xl mb-1"
                ><img :src="financesIcon" alt="" class="w-10 h-10 m-auto"
              /></span>
              Price Predictions
            </router-link>
            <router-link
              to="/advices"
              class="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-center transition-colors"
            >
              <span class="block text-2xl mb-1"
                ><img :src="predictionIcons" alt="" class="w-10 h-10 m-auto"
              /></span>
              Personalized Advices
            </router-link>
            <router-link
              to="/expenses"
              class="p-3 rounded-xl bg-gray-50 hover:bg-indigo-300 text-gray-700 font-semibold text-center transition-colors"
            >
              <span class="block text-2xl mb-1"
                ><img :src="expenses" alt="" class="w-10 h-10 m-auto"
              /></span>
              Expenses
            </router-link>
            <router-link
              to="/profile"
              class="p-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-center transition-colors"
            >
              <span class="block text-2xl mb-1"
                ><img :src="profileUserIcon" alt="" class="w-10 h-10 m-auto"
              /></span>
              Profile
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div
    v-if="notUpdated"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
  >
    <div class="bg-white p-6 rounded-md w-80 shadow-lg text-center">
      <h1 class="text-lg font-semibold">
        Please update the income before you proceed.
      </h1>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";
import { baseUrl } from "../utils/baseUrl";
import expenses from "../assets/corp-interest-expenses-svgrepo-com.svg";
import menuIcon from "../assets/menu-icon.svg";
import closeIcon from "../assets/close-x-svgrepo-com.svg";
import home from "../assets/home-svgrepo-com.svg";
import predictionIcons from "../assets/ai-explainability-svgrepo-com.svg";
import financesIcon from "../assets/financial-bars-stats-svgrepo-com.svg";
import profileUserIcon from "../assets/profile-circle-svgrepo-com.svg";
import { useRouter } from "vue-router";

const router = useRouter();

const notUpdated = ref(false);

const user = ref({});
const loading = ref(true);

// Reactive State
const balance = ref(0);
const userTotalIcome = ref(0);
const monthlyExpenses = ref(0);
const financialHealth = ref({ score: 0, status: "Calculating..." });
const savingsGoal = ref(0); // This would ideally come from a goals API
const recentTransactions = ref([]);
const stats = ref({
  expenses: 0,
  categories: 0,
  items: 0,
  ai_insight: "Loading insights...",
});

// Computed
const formattedBalance = computed(() => {
  return new Intl.NumberFormat("en-MW", {
    style: "currency",
    currency: "MWK",
  }).format(balance.value);
});

const formattedMonthlyExpenses = computed(() => {
  return new Intl.NumberFormat("en-MW", {
    style: "currency",
    currency: "MWK",
  }).format(monthlyExpenses.value);
});

const fetchData = async () => {
  try {
    const token = localStorage.getItem("access_token");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    // 1. Get Dashboard Stats & AI Insight
    const dashboardRes = await axios.get(`${baseUrl}/ai/dashboard`, config);
    stats.value = dashboardRes.data;

    // 2. Get Monthly Expenses
    const summaryRes = await axios.get(`${baseUrl}/expenses/summary`, config);
    monthlyExpenses.value = summaryRes.data.monthly;

    // 3. Get Income to calculate Balance
    const incomeRes = await axios.get(`${baseUrl}/income/current`, config);
    userTotalIcome.value = incomeRes.data.total;
    const totalIncome = incomeRes.data.total;
    console.log(balance.value);
    // if (balance.value <= 0) {
    //   // alert("your income is greater than zero you will be redicted", userTotalIcome.value);
    //   notUpdated.value = true;

    //   setTimeout(() => {
    //     router.push("/expenses");
    //     notUpdated.value = false;
    //   }, 3000);
    // }

    // Calculate Balance (Income - Expenses) - simplified for now
    // Ideally balance should be cumulative, but for this MVP we'll use (Monthly Income - Monthly Expenses)
    // or if we had a total balance endpoint. Let's use (Total Income - Total Expenses) logic if possible,
    // but for now let's assume Balance = Monthly Income - Monthly Expenses for the current month context
    balance.value = totalIncome - monthlyExpenses.value;

    // 4. Get Financial Health
    const healthRes = await axios.get(`${baseUrl}/ai/financial-health`, config);
    financialHealth.value = healthRes.data;

    // 5. Get Recent Transactions
    const expensesRes = await axios.get(`${baseUrl}/expenses`, config);
    // Take top 5
    recentTransactions.value = expensesRes.data.slice(0, 5).map((tx) => ({
      title: tx.title,
      date: new Date(tx.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      category: tx.category,
      amount: -tx.amount, // Expenses are negative
      icon: getCategoryIcon(tx.category),
      iconBg: getCategoryColor(tx.category),
    }));
  } catch (error) {
    console.error("Failed to fetch dashboard data:", error);
  } finally {
    loading.value = false;
  }
};

// Helper functions for icons/colors
const getCategoryIcon = (category) => {
  const map = {
    Food: "🍔",
    Transport: "🚗",
    Utilities: "💡",
    Entertainment: "🎬",
    Healthcare: "🏥",
    Education: "📚",
    Shopping: "🛍️",
    Other: "📦",
  };
  return map[category] || "💰";
};

const getCategoryColor = (category) => {
  const map = {
    Food: "bg-orange-100 text-orange-600",
    Transport: "bg-blue-100 text-blue-600",
    Utilities: "bg-yellow-100 text-yellow-600",
    Entertainment: "bg-purple-100 text-purple-600",
    Healthcare: "bg-red-100 text-red-600",
    Education: "bg-indigo-100 text-indigo-600",
    Shopping: "bg-pink-100 text-pink-600",
    Other: "bg-gray-100 text-gray-600",
  };
  return map[category] || "bg-gray-100 text-gray-600";
};

onMounted(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    user.value = JSON.parse(storedUser);
  }
  fetchData();
});
</script>

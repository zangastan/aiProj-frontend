<!-- Expenses Page with Full Backend Integration and Charts -->
<template>
  <div class="w-full m-auto max-w-7xl mx-auto p-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
      <div>
        <h1 class="font-bold text-amber-900 text-4xl">Manage Your Expenses</h1>
        <p class="text-gray-600 mt-2 text-lg">Track your spending and manage your budget.</p>
      </div>
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column: Forms and Charts -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Add Expense Card -->
        <div class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-amber-500">
          <div class="flex items-center gap-2 mb-6">
            <!-- <span class="text-2xl">💸</span> -->
            <h2 class="text-2xl font-bold text-amber-900">Add New Expense</h2>
          </div>

          <!-- Form Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <!-- Date -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Date</label>
              <input
                type="date"
                v-model="form.date"
                class="w-full px-4 py-3 border-1 border-[#474747] rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              />
            </div>

            <div class="flex flex-row gap-4">
            <!-- Item -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Item</label>
              <select
                v-model="form.item"
                class="w-full px-4 py-3 border-1 border-[#474747] rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              >
                <option value="">-- SELECT ITEM --</option>
                <option value="Rice">Rice</option>
                <option value="Maize">Maize</option>
                <option value="Sugar">Sugar</option>
                <!-- <option value="Cooking Oil">Cooking Oil</option> -->
                <!-- <option value="Beans">Beans</option>
                <option value="Vegetables">Vegetables</option> -->
                <!-- <option value="Meat">Meat</option>
                <option value="Fish">Fish</option> -->
                <option value="Electricity">Electricity</option>
                <option value="Water">Water</option>
                <option value="Transport">Transport</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Shopping">Shopping</option>
                <!-- <option value="Education">Education</option> -->
              </select>
            </div>

            <!-- Amount -->
            <div class="md:col-span-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Amount (MK)</label>
              <input
                type="number"
                v-model="form.amount"
                placeholder="Enter amount"
                class="w-full px-4 py-3 border-1 border-[#474747] rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              />
            </div>
            </div>


            <!-- Category Display (Auto-assigned) -->
            <div class="md:col-span-2" v-if="form.item">
              <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
                <span class="text-sm font-semibold text-amber-800">Category:</span>
                <span class="bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                  {{ getCategory(form.item) }}
                </span>
              </div>
            </div>
          </div>

          <div class="text-right">
            <button
              @click="addExpense"
              class="px-4 py-3 text-white font-bold bg-amber-600 hover:bg-amber-700 rounded-xl shadow-lg transition-all hover:scale-105"
            >
              {{isLoadingNewExpense ? "Adding New Expense..." : "Add new expense"}}
            </button>
          </div>
        </div>

    <div v-if="isLoadingPage" class="flex flex-col justify-center items-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      <span>Loading User Expenses</span>
    </div>

        <!-- Visual Charts -->
        <div v-if="!isLoadingPage" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Pie Chart - Category Breakdown -->
          <div class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-purple-500">
            <h3 class="text-lg font-bold text-amber-900 mb-4">Spending by Category</h3>
            <Pie v-if="chartData.pie.labels.length > 0" :data="chartData.pie" :options="chartOptions.pie" />
            <p v-else class="text-center text-gray-500 py-8">No data yet</p>
          </div>

          <!-- Bar Chart - Weekly Trend -->
          <div v-if="!isLoadingPage" class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-blue-500">
            <h3 class="text-lg font-bold text-amber-900 mb-4">Spending Trend</h3>
            <Line v-if="chartData.line.labels.length > 0" :data="chartData.line" :options="chartOptions.line" />
            <p v-else class="text-center text-gray-500 py-8">No data yet</p>
          </div>
        </div>

        <!-- Expense List Card -->
        <div v-if="!isLoadingPage" class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-indigo-500">
          <div class="flex items-center gap-2 mb-6">
            <span class="text-2xl">📋</span>
            <h2 class="text-2xl font-bold text-amber-900">Recent Expenses</h2>
          </div>

          <div v-if="expenses.length === 0" class="text-center py-12">
            <span class="text-6xl mb-4 block">📭</span>
            <p class="text-gray-500 text-lg">No expenses added yet.</p>
            <p class="text-gray-400 text-sm mt-2">Start tracking your spending above!</p>
          </div>

          <div v-else class="space-y-3">
            <div
              v-for="(expense, index) in expenses.slice(0, 10)"
              :key="index"
              class="flex items-center justify-between  p-4 hover:bg-gray-50 rounded-xl transition-colors border border-gray-400"
            >
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xl font-bold">
                  {{ getCategoryIcon(expense.category) }}
                </div>
                <div>
                  <p class="font-bold text-gray-800">{{ expense.item || expense.title }}</p>
                  <p class="text-xs text-gray-500">{{ formatDate(expense.date) }} • {{ expense.category }}</p>
                </div>
              </div>
              <span class="font-bold text-gray-800 text-lg">MK {{ expense.amount }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right Column: Income, Stats, and Budget -->
      <div v-if="!isLoadingPage" class="space-y-6">
        <!-- Income Card -->
        <div class="bg-amber-600/67 rounded-2xl shadow-lg p-6 text-white">
          <div class="flex items-center gap-2 mb-4">
            <span class="text-3xl">💰</span>
            <h2 class="text-xl font-bold">Monthly Income</h2>
          </div>
          
          <div class="mb-6">
            <p class="text-green-100 text-sm mb-2">Current Income</p>
            <h3 class="text-4xl font-bold">MK {{ currentIncome.toLocaleString() }}</h3>
          </div>

          <div class="bg-[#ffefd4]/20 rounded-xl p-4 backdrop-blur-sm">
            <label class="block text-sm font-semibold mb-2">Update Income</label>
            <input
              type="number"
              v-model="newIncome"
              placeholder="Enter new income"
              class="w-full px-4 py-3 rounded-lg text-gray-800 font-semibold mb-3 focus:ring-2 focus:ring-white"
            />
            <button
              @click="updateIncome"
              class="w-full bg-[#ffefd4] text-green-700 px-4 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors"
            >
              {{isLoadingUpdateIncome ? "Updating income..." :  "Update Income"}}
            </button>
          </div>
        </div>

        <!-- Spending Summary -->
        <div class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-orange-500">
          <h3 class="text-lg font-bold text-amber-900 mb-4">Spending Summary</h3>
          
          <div class="space-y-3">
            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span class="text-gray-600 font-medium">Today</span>
              <span class="font-bold text-gray-800">MK {{ summary.daily.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span class="text-gray-600 font-medium">This Week</span>
              <span class="font-bold text-gray-800">MK {{ summary.weekly.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span class="text-gray-600 font-medium">This Month</span>
              <span class="font-bold text-red-600">MK {{ summary.monthly.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-purple-500">
          <h3 class="text-lg font-bold text-amber-900 mb-4">Financial Overview</h3>
          
          <div class="space-y-4">
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Total Expenses</span>
              <span class="font-bold text-gray-800">{{ expenses.length }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Monthly Spent</span>
              <span class="font-bold text-red-600">MK {{ summary.monthly.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Remaining</span>
              <span class="font-bold text-green-600">MK {{ (currentIncome - summary.monthly).toLocaleString() }}</span>
            </div>
          </div>

          <div class="mt-4 pt-4 border-t border-gray-200">
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div 
                class="bg-gradient-to-r from-amber-500 to-amber-600 h-3 rounded-full transition-all"
                :style="{ width: `${Math.min((summary.monthly / currentIncome) * 100, 100)}%` }"
              ></div>
            </div>
            <p class="text-xs text-gray-500 mt-2 text-center">
              {{ ((summary.monthly / currentIncome) * 100).toFixed(1) }}% of income spent
            </p>
          </div>
        </div>

        <!-- Budget Management -->
        <div class="bg-[#ffefd4] rounded-2xl shadow-md p-6 border-b-4 border-pink-500">
          <h3 class="text-lg font-bold text-amber-900 mb-4">Budget Tracker</h3>
          
          <!-- Add Budget Form -->
          <div class="mb-4 p-3 bg-gray-50 rounded-lg">
            <select v-model="budgetForm.category" class="w-full px-3 py-2 rounded-lg border mb-2">
              <option value="">Select Category</option>
              <option v-for="cat in categories" :key="cat">{{ cat }}</option>
            </select>
            <input 
              type="number" 
              v-model="budgetForm.amount" 
              placeholder="Budget amount"
              class="w-full px-3 py-2 rounded-lg border mb-2"
              required
            />
            <button 
              @click="addBudget"
              class="w-full bg-[#cc863b] text-white py-2 rounded-lg font-semibold hover:bg-pink-700"
            >
             {{isLoadingNewExpense ? "Setting budget..." : "Set Budget"}}
            </button>
          </div>

          <!-- Budget List -->
          <div v-if="budgets.length > 0" class="space-y-3">
            <div v-for="budget in budgets" :key="budget.category" class="p-3 bg-gray-50 rounded-lg">
              <div class="flex justify-between items-center mb-2">
                <span class="font-semibold text-gray-800">{{ budget.category }}</span>
                <span class="text-sm" :class="budget.percentage > 100 ? 'text-red-600' : 'text-green-600'">
                  {{ budget.percentage.toFixed(0)  }}%
                </span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2 mb-1">
                <div 
                  class="h-2 rounded-full transition-all"
                  :class="budget.percentage > 100 ? 'bg-red-500' : 'bg-green-500'"
                  :style="{ width: `${Math.min(budget.percentage, 100)}%` }"
                ></div>
              </div>
              <p class="text-xs text-gray-600">
                MK {{ budget.spent.toLocaleString() }} / MK {{ budget.budgeted.toLocaleString() }}
              </p>
            </div>
          </div>
          <p v-else class="text-center text-gray-500 text-sm py-4">No budgets set</p>
        </div>

        <!-- Quick Actions -->
        <div class="bg-[#ffefd4] rounded-2xl shadow-md p-6">
          <h3 class="text-lg font-bold text-amber-900 mb-4">Quick Actions</h3>
          <div class="space-y-3">
            <router-link
              to="/dashboard"
              class="block p-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold text-center transition-colors"
            >
              📊 View Dashboard
            </router-link>
            <router-link
              to="/recommendations"
              class="block p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-center transition-colors"
            >
              💡 Get Recommendations
            </router-link>
          </div>
        </div>
    </div>

    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { ref, onMounted, computed, watch } from "vue";
import { baseUrl } from "../utils/baseUrl";
import { Pie, Line } from 'vue-chartjs';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// Register Chart.js components
ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const token = localStorage.getItem("access_token");
const isLoadingPage = ref(false)
const isLoadingNewExpense = ref(false)
const isLoadingNewBudget = ref(false)

const expenses = ref([]);
const currentIncome = ref(0);
const newIncome = ref("");
const budgets = ref([]);
const summary = ref({
  daily: 0,
  weekly: 0,
  monthly: 0,
  by_category: {}
});

// Category mapping for items
const categoryMap = {
  'Rice': 'Food',
  'Maize': 'Food',
  'Sugar': 'Food',
  'Cooking Oil': 'Food',
  'Beans': 'Food',
  'Vegetables': 'Food',
  'Meat': 'Food',
  'Fish': 'Food',
  'Electricity': 'Utilities',
  'Water': 'Utilities',
  'Transport': 'Transport',
  'Entertainment': 'Entertainment',
  'Healthcare': 'Healthcare',
  'Education': 'Education',
  'Shopping': 'Shopping'
};

const categories = ['Food', 'Utilities', 'Transport', 'Entertainment', 'Healthcare', 'Education', 'Shopping', 'Other'];

// Category icons
const categoryIcons = {
  'Food': '🍽️',
  'Transport': '🚗',
  'Entertainment': '🎬',
  'Utilities': '💡',
  'Healthcare': '🏥',
  'Education': '📚',
  'Shopping': '🛍️',
  'Other': '📦'
};

// Initialize forms
const form = ref({
  date: "",
  item: "",
  amount: ""
});

const budgetForm = ref({
  category: "",
  amount: ""
});

// Chart data
const chartData = ref({
  pie: {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: [
        '#F59E0B', '#EF4444', '#3B82F6', '#10B981', '#8B5CF6', '#EC4899', '#F97316', '#6B7280'
      ]
    }]
  },
  line: {
    labels: [],
    datasets: [{
      label: 'Daily Spending',
      data: [],
      borderColor: '#F59E0B',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      tension: 0.4
    }]
  }
});

const chartOptions = {
  pie: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  },
  line: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
};

// Get category for item
const getCategory = (item) => {
  return categoryMap[item] || 'Other';
};

// Get category icon
const getCategoryIcon = (category) => {
  return categoryIcons[category] || '📦';
};

// Format date
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
};

// Fetch all data
const fetchData = async () => {
  try {
    isLoadingPage.value = true;
    // Fetch expenses
    const expRes = await axios.get(`${baseUrl}/expenses`, { 
      headers: { Authorization: `Bearer ${token}` } 
    });
    expenses.value = expRes.data;

    // Fetch current income
    const incomeRes = await axios.get(`${baseUrl}/income/current`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    currentIncome.value = incomeRes.data.total || 0;

    // Fetch spending summary
    const summaryRes = await axios.get(`${baseUrl}/expenses/summary`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    summary.value = summaryRes.data;

    // Fetch budget summary
    const budgetRes = await axios.get(`${baseUrl}/budgets/summary`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    budgets.value = budgetRes.data;

    // Fetch analytics for charts
    const analyticsRes = await axios.get(`${baseUrl}/expenses/analytics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    updateCharts(analyticsRes.data);
    isLoadingPage.value = false;
  } catch (err) {
    console.error("Error fetching data:", err);
  }
};

// Update charts with real data
const updateCharts = (analytics) => {
  // Pie chart - category breakdown
  const categories = Object.keys(analytics.by_category);
  const amounts = Object.values(analytics.by_category);
  
  chartData.value.pie = {
    labels: categories,
    datasets: [{
      data: amounts,
      backgroundColor: [
        // 2 - utilities ,  1 - Food , 3 - Entertainment, 4 - Healthcare
        '#E4721D', '#EF4444', '#7A44B8', '#54B844', '#8B5CF6', '#EC4899', '#F97316', '#6B7280'
      ]
    }]
  };

  // Line chart - trend
  chartData.value.line = {
    labels: analytics.trend.dates,
    datasets: [{
      label: 'Daily Spending',
      data: analytics.trend.amounts,
      borderColor: '#F59E0B',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      tension: 0.4
    }]
  };
};

onMounted(async () => {
  await fetchData();
});

const addExpense = async () => {
  // Validate form
    isLoadingNewExpense.value = true;
  if (!form.value.date || !form.value.item || !form.value.amount) {
    alert("Please fill in all fields");
      isLoadingNewExpense.value = false;
    return;
  }


  try {
    const category = getCategory(form.value.item);
    
    const payload = {
      title: form.value.item,
      category: category,
      amount: Number(form.value.amount),
      date: form.value.date
    };
    
    const res = await axios.post(`${baseUrl}/expenses`, payload, { 
      headers: { Authorization: `Bearer ${token}` } 
    });
    isLoadingNewExpense.value = true;
    expenses.value.unshift(res.data);
    
    // Reset form
    form.value = {
      date: "",
      item: "",
      amount: ""
    };

    // Refresh data to update charts and summaries
   
    // await fetchData();
    
  } catch (err) {
    console.error("Error adding expense:", err);
    alert("Failed to add expense. Please try again.");
  }
};

const isLoadingUpdateIncome = ref(false)
const updateIncome = async () => {
     isLoadingUpdateIncome.value = true;
  if (!newIncome.value || newIncome.value <= 0) {
    alert("Please enter a valid income amount");
    return;
  }

  try {
 
    const today = new Date().toISOString().split('T')[0];
    
    await axios.post(`${baseUrl}/income`, {
      amount: Number(newIncome.value),
      source: "Monthly Income",
      date: today
    }, { 
      headers: { Authorization: `Bearer ${token}` } 
    });
    
    isLoadingUpdateIncome. value = false;

    currentIncome.value = Number(newIncome.value);
    newIncome.value = "";
    
    // alert("Income updated successfully!");
  } catch (err) {
    console.error("Error updating income:", err);
    alert("Failed to update income. Please try again.");
  }
};

const addBudget = async () => {
   isLoadingNewBudget.value = true;
  if (!budgetForm.value.category || !budgetForm.value.amount) {
    alert("Please select a category and enter an amount");
    return;
  }

 

  try {
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    
    await axios.post(`${baseUrl}/budgets`, {
      category: budgetForm.value.category,
      amount: Number(budgetForm.value.amount),
      month: currentMonth
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

     isLoadingNewBudget.value = false;
    // Reset form
    budgetForm.value = {
      category: "",
      amount: ""
    };

    // Refresh budgets
   
    await fetchData();
    
    // alert("Budget set successfully!");
  } catch (err) {
    console.error("Error setting budget:", err);
    alert("Failed to set budget. Please try again.");
  }
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>

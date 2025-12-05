<template>
  <div class="dashboard">

    <!-- Top Navigation -->
    <nav class="top-nav">
      <button @click="sidebarOpen = !sidebarOpen" class="menu-btn">☰</button>

      <div class="income-text">
        Monthly Income: MWK {{ monthlyIncome.toLocaleString() }}
      </div>

      <div class="profile">
        <span>{{ profileName }}</span>
        <div class="profile-icon">
          {{ profileName.charAt(0).toUpperCase() }}
        </div>
      </div>
    </nav>

    <!-- Sidebar -->
    <div v-if="sidebarOpen" class="sidebar">
      <ul>
        <li>Dashboard</li>
        <li>Expenses</li>
        <li>Trends</li>
        <li>Settings</li>
      </ul>
    </div>

    <!-- Main grid -->
    <div class="grid">

      <!-- Pie Chart -->
      <div class="card">
        <h2>Expenses Breakdown</h2>
        <div class="chart-container">
          <canvas id="pieChart"></canvas>
        </div>
      </div>

      <!-- Line Chart -->
      <div class="card">
        <h2>Spending Trend</h2>
        <div class="chart-container">
          <canvas id="lineChart"></canvas>
        </div>
      </div>

      <!-- Alerts -->
      <div class="card full-width">
        <h2>Quick Alerts</h2>
        <p class="center">• Price increase detected <br> • You're overspending on groceries</p>
      </div>

    </div>

  </div>
</template>

<script>
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

export default {
  name: "MainDashBoard",

  data() {
    return {
      sidebarOpen: false,
      profileName: "Yayiro",
      monthlyIncome: 2000000,
    }
  },

  mounted() {
    this.createPieChart()
    this.createLineChart()
  },

  methods: {
    createPieChart() {
      new Chart(document.getElementById('pieChart'), {
        type: 'pie',
        data: {
          labels: ['Food', 'Transport', 'Bills', 'Shopping'],
          datasets: [{
            data: [50000, 30000, 20000, 10000],
            backgroundColor: ['#ff7043', '#ffca28', '#26a69a', '#7e57c2'],
            borderColor: '#ffffff',
            borderWidth: 2
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      })
    },

    createLineChart() {
      new Chart(document.getElementById('lineChart'), {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Spending',
            data: [120000, 90000, 150000, 100000, 180000, 210000],
            backgroundColor: 'rgba(255,112,67,0.25)',
            borderColor: '#ff7043',
            pointBackgroundColor: '#ff7043',
            borderWidth: 3,
            tension: 0.4
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      })
    }
  }
}
</script>

<style scoped>
/* Background colors */
.dashboard {
  width: 100%;
  height: 100vh;
  background: #ffcd90;
  display: flex;
  flex-direction: column;
}

/* Top Nav */
.top-nav {
  width: 100%;
  background: #ffcd90;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.menu-btn {
  font-size: 24px;
  font-weight: bold;
  color: white;
  background: none;
  border: none;
  cursor: pointer;
}

.income-text {
  color: white;
  font-size: 22px;
  font-weight: bold;
}

.profile {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  font-weight: bold;
}

.profile-icon {
  width: 32px;
  height: 32px;
  background: white;
  color: #ffcd90;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Sidebar */
.sidebar {
  width: 200px;
  background: #ffcd90;
  padding: 16px;
  position: absolute;
  top: 60px;
  left: 0;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}

.sidebar ul li {
  margin: 12px 0;
  font-weight: bold;
  color: white;
  cursor: pointer;
}

/* Grid */
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 16px;
  flex: 1;
  overflow: hidden;
}

/* Card */
.card {
  background: #fff4df;
  padding: 16px;
  border-radius: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
}

.card.full-width {
  grid-column: span 2;
}

.chart-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.center {
  text-align: center;
}
</style>

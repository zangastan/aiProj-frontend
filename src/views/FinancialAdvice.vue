<template>
  <div class="min-h-screen p-6" :style="{ backgroundColor: '#ffd998' }">
    <!-- Page Title -->
    <h1
      class="text-4xl font-extrabold text-center mb-6"
      :style="{ color: '#a5733a' }"
    >
      Personalized Financial Advice
    </h1>

    <!-- Divider Line -->
    <div
      class="w-full h-[1px] mb-6"
      :style="{ backgroundColor: '#a5733a' }"
    ></div>

    <!-- Intro Section Card -->
    <div
      class="rounded-xl p-6 shadow-md mb-6"
      :style="{ backgroundColor: '#fff7e9' }"
    >
      <h2 class="text-xl font-bold mb-2" :style="{ color: '#a5733a' }">
        Overview
      </h2>

      <p class="text-gray-700 leading-relaxed">
        Here are AI-generated personalized recommendations for improving your
        financial stability based on your income, spending, and expected food
        price changes.
      </p>
    </div>

    <!-- Advice Cards Section -->
    <h2 class="text-xl font-bold mb-4" :style="{ color: '#a5733a' }">
      Your AI Recommendations
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <AdviceCard
        title="Reduce Spending in High-Cost Categories"
        message="Your food expenses are 35% of your income. Consider bulk buying, avoiding takeout, and switching to cheaper alternatives."
      />

      <AdviceCard
        title="Strategic Purchasing Recommendation"
        message="Rice prices may increase by 15% in 2 weeks. Buying now can save you up to MK4,500 this month."
      />

      <AdviceCard
        title="Cheaper Substitution Options"
        message="Cooking oil prices may spike. Switch to alternative brands or wholesale sources to save 8–12%."
      />

      <AdviceCard
        title="Savings Strategy"
        message="You have K25,000 surplus monthly. Save 20% automatically to strengthen your financial base."
      />

      <AdviceCard
        title="Emergency Fund Guidance"
        message="Your emergency savings are low. Aim for at least 1–2 months of essential expenses."
      />3

      <AdviceCard
        title="Goal-Based Planning"
        message="You can plan for short-term goals (gadget, trip) by allocating 10% monthly."
      />
    </div>
  </div>
</template>

<script>
import AdviceCard from "../components/AdviceCard.vue";

export default {
  name: "FinancialAdvice",
  components: { AdviceCard },
};
</script>

<style scoped>
/* Smooth rounded card styling */
.shadow-md {
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.15);
}
</style>

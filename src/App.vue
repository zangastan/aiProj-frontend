<script setup>
import Categories from './views/Categories.vue';
import Expenses from './views/Expenses.vue';
import Login from './views/Login.vue';
import PricePrediction from './views/PricePrediction.vue';
</script>

<template>
  <div class="bg-[url('bg.jpg')] h-full">
  <!-- <Login/> -->
  </div>

  <div class="mt-5">
    <!-- <Categories/> -->
     <!-- <Expenses/> -->
      <PricePrediction/>
  </div>
</template>

<style>
    body {
      background-image: url("/bg.jpg");
      background-size: cover;
      background-blend-mode: darken;
      background-repeat: no-repeat;
      background-attachment: fixed;
      background-position: bottom;
    }
</style>

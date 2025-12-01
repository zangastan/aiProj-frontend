<script setup>
import Navbar from './components/Navbar.vue';
import Categories from './views/Categories.vue';
import Expenses from './views/Expenses.vue';
import Login from './views/Login.vue';
import PricePrediction from './views/PricePrediction.vue';
</script>

<template>
  <Navbar/>

  <div class="z-20">
  <router-view/>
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

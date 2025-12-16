<script setup>
import Navbar from './components/Navbar.vue';
import Categories from './views/Categories.vue';
import Expenses from './views/Expenses.vue';
import Login from './views/Login.vue';
import PricePrediction from './views/PricePrediction.vue';

import { ref } from 'vue';

// const isAuth = ref()
const isAuth = localStorage.getItem("access_token")
</script>

<template>

  <Navbar v-if="isAuth"/>

  <div class="z-20">
  <router-view/>
  </div>

</template>

<style>
    body {
      background-image: url("/bg.jpg");
      background-size: 100%;
      background-blend-mode: darken;
      background-repeat: no-repeat;
      background-attachment: fixed;
      background-position: center bottom -300px;

    }
</style>

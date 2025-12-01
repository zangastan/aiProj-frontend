<template>
  <div class="z-40 w-full sticky top-0 backdrop-blur-2xl">
    <div class="flex flex-row p-2 justify-between items-center-safe">
      <img
        @click="openNavigation"
        :src="menuIcon"
        class="object-cover h-6 w-8 ml-4 text-amber-600 cursor-pointer"
      />
      <p class="text-xl font-semibold text-amber-700 text-center md:text-2xl">
        {{ route.name }}
      </p>
      <router-link
        to="/"
        class="p-2 text-white text-lg rounded-lg cursor-pointer"
        >Monalisa</router-link
      >
    </div>
  </div>

  <!-- Side Navigation Bar -->
  <div
    v-if="openNav"
    class="z-50 w-full h-full transition-all duration-75 backdrop-blur-xs fixed top-0"
  >
    <div class="flex flex-col w-80 h-full p-5 bg-amber-800/80 gap-10">
      <div class="flex flex-row align-items-middle gap-6 justify-center alight">
        <img
          :src="profileUserIcon"
          class="h-16 w-16 bg-amber-600/80 rounded-full cover"
        />
        <div class="flex flex-col text-white">
          <p class="text-lg font-bold">Monalisa</p>
          <p class="text-md">monalisa@gmail.com</p>
        </div>
        <img
          @click="openNavigation"
          :src="closeIcon"
          class="w-8 h-8 cursor-pointer"
        />
      </div>
      <hr class="w-full text-white" />

      <div class="flex flex-col gap-3">
        <router-link
          @click="openNavigation"
          to="/"
          class="flex flex-row gap-4 p-2 text-white text-lg bg-amber-600 rounded-lg cursor-pointer items-center-safe"
        >
          <img :src="home" class="h-8 w-8" />
          Dashboard
        </router-link>
        <router-link
          @click="openNavigation"
          to="/expenses"
          class="flex flex-row gap-4 p-2 text-white text-lg bg-amber-600 rounded-lg cursor-pointer items-center-safe"
        >
          <img :src="expenses" class="h-8 w-8" />
          Expenses
        </router-link>
        <router-link
          @click="openNavigation"
          to="/prediction"
          class="p-2 flex flex-row gap-4 text-white text-lg bg-amber-600 rounded-lg cursor-pointer"
        >
          <img :src="predictionIcons" class="h-8 w-8" />
          Predictions</router-link
        >
        <router-link
   
          @click="openNavigation"
          to="/financial-health"
          class="flex flex-row p-2 text-white text-lg bg-amber-600 rounded-lg cursor-pointer gap-2 items-center-safe"
          >
               <img :src="financesIcon" class="h-8 w-8"/>
          Financial Health
          </router-link
        >

        <router-link
          @click="openNavigation"
          to="/logout"
          class="flex flex-row p-2 text-white text-lg bg-red-600 rounded-lg cursor-pointer gap-5 fixed bottom-5"
        >
          
          <img :src="logout" class="h-8 w-8"
        /></router-link>

        <router-link
          @click="openNavigation"
          to="/profile"
          class="flex flex-row p-2 text-white text-lg bg-amber-600 rounded-lg cursor-pointer gap-2 items-center-safe"
          >
          <img :src="profileUserIcon" class="h-8 w-8"/>
          Profile</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import profileUserIcon from "../assets/profile-icon.svg?component";
import menuIcon from "../assets/menu-icon.svg?component";
import closeIcon from "../assets/close-x-svgrepo-com.svg?component";
import logout from "../assets/logout-svgrepo-com.svg?component";
import home from "../assets/home-svgrepo-com.svg?component";
import financesIcon from "../assets/financial-bars-stats-svgrepo-com.svg"
import predictionIcons from "../assets/ai-explainability-svgrepo-com.svg";
import expenses from"../assets/corp-interest-expenses-svgrepo-com.svg";
import { ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const openNav = ref(false);

const openNavigation = () => {
  openNav.value = !openNav.value;
};
</script>

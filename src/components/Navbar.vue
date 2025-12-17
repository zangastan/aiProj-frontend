<template>
  <div class="z-0 w-full sticky top-0 backdrop-blur-2xl">
    <div class="flex flex-row p-2 justify-between items-center-safe">
      <img
        @click="openNavigation"
        :src="menuIcon"
        class="object-cover h-6 w-6 ml-4 text-amber-600 cursor-pointer"
      />
      <p class="text-xl font-sans text-amber-700 text-center md:text-red-900">
        {{ route.name }}
      </p>
      <router-link
        to="/"
        class="p-2 text-white text-lg rounded-lg cursor-pointer"
        >{{ user?.full_name || 'Guest' }}</router-link
      >
    </div>
  </div>

  <!-- Side Navigation Bar -->
  <div
    v-if="openNav"
    class="z-50 w-full h-full transition-all duration-75 backdrop-blur-xs fixed top-0"
  >
    <div class="flex flex-col w-80 h-full p-5 bg-[#74543c]  gap-10">
      <div class="flex flex-row align-items-middle gap-6 justify-center alight">
        <img
          :src="profileUserIcon"
          class="h-16 w-16 bg-[#c09c82] rounded-full cover"
        />
        <div class="flex flex-col text-white">
          <p class="text-md font-bold">{{ user?.full_name || 'Guest' }}</p>
          <p class="text-xs text-leading">{{ user?.email || 'Guest' }}</p>
        </div>
        <img
          @click="openNavigation"
          :src="closeIcon"
          class="w-6 h-6 cursor-pointer"
        />
      </div>
      <hr class="w-full text-white" />

      <div class="flex flex-col gap-3">
        <router-link
          @click="openNavigation"
          to="/dashboard"
          class="flex flex-row gap-4 bg-[#c09c82]  p-2 text-white text-lg rounded-lg cursor-pointer items-center-safe"
        >
          <img :src="home" class="h-8 w-8" />
          Dashboard
        </router-link>
        <router-link
          @click="openNavigation"
          to="/expenses"
          class="flex flex-row gap-4 p-2 text-white text-lg bg-[#c09c82]  rounded-lg cursor-pointer items-center-safe"
        >
          <img :src="expenses" class="h-8 w-8" />
          Expenses
        </router-link>
        <router-link
          @click="openNavigation"
          to="/prediction"
          class="p-2 flex flex-row gap-4 text-white text-lg bg-[#c09c82]  rounded-lg cursor-pointer"
        >
          <img :src="predictionIcons" class="h-8 w-8" />
          Predictions</router-link
        >
        <router-link
          @click="openNavigation"
          to="/recommendations"
          class="flex flex-row gap-4 p-2 text-white text-lg bg-[#c09c82]  rounded-lg cursor-pointer items-center-safe"
        >
          <img :src="financesIcon" class="h-8 w-8" />
          Recommendations
        </router-link>
        <!-- <router-link
          @click="openNavigation"
          to="/advices"
          class="flex flex-row gap-4 p-2 text-white text-lg bg-[#c09c82]  rounded-lg cursor-pointer items-center-safe"
        >
          <img :src="financesIcon" class="h-8 w-8" />
          Advices
        </router-link> -->
        <router-link
          @click="openNavigation"
          to="/financial-health"
          class="flex flex-row p-2 text-white text-lg bg-[#c09c82]  rounded-lg cursor-pointer gap-2 items-center-safe"
          >
               <img :src="financesIcon" class="h-8 w-8"/>
          Financial Health</router-link
        >
      <router-link
          @click="openNavigation"
          to="/profile"
          class="flex flex-row gap-4 p-2 text-white text-lg bg-[#c09c82]  rounded-lg cursor-pointer items-center-safe"
        >
       <img :src="profileUserIcon" class="h-8 w-8"/>
          Profile
        </router-link>


        <a
          @click="handleLogout"
          class="flex flex-row p-2 text-white text-lg bg-[#e75e34] rounded-lg cursor-pointer gap-5 fixed bottom-5"
        >
          <img :src="logoutIcon" class="h-8 w-8"/>
          <span v-if="openNav" class="ml-2">Logout</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, type Ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import expenses from "../assets/corp-interest-expenses-svgrepo-com.svg";
import menuIcon from "../assets/menu-icon.svg";
import closeIcon from "../assets/close-x-svgrepo-com.svg";
import home from "../assets/home-svgrepo-com.svg";
import predictionIcons from "../assets/ai-explainability-svgrepo-com.svg";
import financesIcon from "../assets/financial-bars-stats-svgrepo-com.svg";
import profileUserIcon from "../assets/profile-circle-svgrepo-com.svg";
import logoutIcon from "../assets/logout-svgrepo-com.svg";

interface User {
  full_name: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
  };
}

const user: Ref<User | null> = ref(null);

const route = useRoute();
const router = useRouter();
const openNav = ref(false);

const openNavigation = () => {
  openNav.value = !openNav.value;
};

const updateUser = () => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    const parsed = JSON.parse(storedUser);
    // Handle both direct property and metadata structure
    user.value = {
      ...parsed,
      full_name: parsed.user_metadata?.full_name || parsed.full_name || 'Guest'
    };
  } else {
    user.value = null;
  }
};

const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("access_token");
  user.value = null;
  openNav.value = false;
  window.location.href = "/login";
  //router.push("/login");
};

onMounted(() => {
  updateUser();
  window.addEventListener('user-updated', updateUser);
});

onUnmounted(() => {
  window.removeEventListener('user-updated', updateUser);
});
</script>

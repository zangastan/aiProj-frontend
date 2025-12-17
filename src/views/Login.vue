<template>
  <div class="bg-white w-sm m-auto rounded-xl shadow-lg">
    <div class="flex flex-col max-w-92 m-auto mt-52 p-5 justify-around gap-5">
      <div class="mb-10">
        <h1 class="font-bold text-amber-900 text-center text-4xl font-sans">Login</h1>
      </div>

      <div>
        <InputFields
          placeholder="someone@example.com"
          type="email"
          v-model="formData.email"
        />
        <InputFields
          placeholder="password"
          type="password"
          v-model="formData.password"
        />
        
        <!-- Error Message -->
        <div v-if="errorMessage" class="mt-3 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ errorMessage }}
        </div>

        <!-- Success Message -->
        <div v-if="successMessage" class="mt-3 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {{ successMessage }}
        </div>

        <div class="m-auto mt-5">
          <button
            @click="submitForm"
            :disabled="isLoading"
            class="w-full p-2 font-bold text-md text-white bg-amber-900/60 rounded-xl transition-transform cursor-pointer hover:scale-102 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isLoading ? "Logging In..." : "Login" }}
          </button>
        </div>

        <div class="flex flex-row w-full mt-3 text-center justify-center gap-1">
          <p>You New?</p>
          <router-link class="underline font-bold" to="/register">Register</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import InputFields from "../components/InputFields.vue";
import api from "../api";

const router = useRouter();
const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const formData = ref({
  email: "",
  password: "",
});

const submitForm = async () => {
  // Reset messages
  errorMessage.value = "";
  successMessage.value = "";

  // Validate inputs
  if (!formData.value.email || !formData.value.password) {
    errorMessage.value = "Please fill in all fields";
    return;
  }

  isLoading.value = true;

  try {
    const { data } = await api.post(`/auth/login`, formData.value);
    
    // Store token and user info
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("user", JSON.stringify(data.user));
    
    successMessage.value = "Login successful! Redirecting...";
    
    // Redirect to dashboard after 1 second
    setTimeout(() => {
      window.location.href = "/dashboard"
      //router.push("/dashboard");
    }, 1000);
    
  } catch (error) {
    console.error("Login error:", error);
    
    if (error.response) {
      errorMessage.value = error.response.data.detail || "Invalid email or password";
    } else if (error.request) {
      errorMessage.value = "Network error. Please check your connection.";
    } else {
      errorMessage.value = "An error occurred. Please try again.";
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
body {
  background-image: url('bg.jpg');
}
</style>
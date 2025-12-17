<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
      <h2 class="text-3xl font-bold text-amber-900 mb-6 text-center">Create Account</h2>
      
      <form @submit.prevent="handleRegister" class="space-y-5">
        <div>
          <label class="block text-amber-900/80 font-medium mb-1">Full Name</label>
          <input 
            v-model="form.name"
            type="text" 
            class="w-full p-3 rounded-xl border border-amber-900/60 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label class="block text-amber-900/80 font-medium mb-1">Email Address</label>
          <input 
            v-model="form.email"
            type="email" 
            class="w-full p-3 rounded-xl border border-amber-900/60 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            placeholder="john@example.com"
            required
          />
        </div>

        <div>
          <label class="block text-amber-900/80 font-medium mb-1">Password</label>
          <input 
            v-model="form.password"
            type="password" 
            class="w-full p-3 rounded-xl border border-amber-900/60 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            placeholder="••••••••"
            required
          />
        </div>

        <button 
          type="submit" 
          class="w-full bg-amber-900/60 hover:bg-amber-700 text-white font-bold py-3 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg"
        >
          Sign Up
        </button>
      </form>

      <p class="mt-6 text-center text-gray-600">
        Already have an account? 
        <router-link to="/login" class="text-amber-700 font-semibold hover:underline">Log in</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const form = ref({
  name: '',
  email: '',
  password: ''
});

const handleRegister = async () => {
  try {
    const response = await api.post('/auth/register', {
      email: form.value.email,
      password: form.value.password,
      full_name: form.value.name
    });
    
    // Auto login or redirect to login
    alert('Registration successful! Please log in.');
    router.push('/login');
  } catch (error) {
    console.error(error);
    alert('Registration failed: ' + (error.response?.data?.detail || error.message));
  }
};
</script>

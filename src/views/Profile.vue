<template>
  <div class="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
    <div class="flex items-center gap-6 mb-8">
      <div class="w-20 h-20 bg-amber-900 rounded-full flex items-center justify-center text-white text-3xl font-bold">
        {{ userInitials }}
      </div>
      <div>
        <h1 class="text-2xl font-bold text-gray-900">My Profile</h1>
        <p class="text-gray-500">{{ user.email }}</p>
      </div>
    </div>

    <div class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input 
            v-model="profile.full_name" 
            type="text" 
            class="w-full p-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input 
            v-model="profile.phone" 
            type="text" 
            class="w-full p-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          >
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <select v-model="profile.location" class="w-full p-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500">
          <option value="Lilongwe">Lilongwe</option>
          <option value="Blantyre">Blantyre</option>
          <option value="Mzuzu">Mzuzu</option>
          <option value="Zomba">Zomba</option>
        </select>
      </div>

      <div class="pt-4 border-t border-gray-200 flex justify-end">
        <button 
          @click="saveProfile" 
          :disabled="saving"
          class="bg-amber-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-800 transition-colors disabled:opacity-50"
        >
          {{ saving ? 'Saving...' : 'Save Changes' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../api';

const user = ref({});
const saving = ref(false);
const profile = ref({
  full_name: '',
  phone: '',
  location: 'Lilongwe'
});

const userInitials = computed(() => {
  if (profile.value.full_name) {
    return profile.value.full_name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }
  return user.value.email ? user.value.email[0].toUpperCase() : 'U';
});

onMounted(async () => {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    user.value = JSON.parse(storedUser);
    
    // Pre-fill from local storage first
    profile.value.full_name = user.value.user_metadata?.full_name || '';
    profile.value.phone = user.value.user_metadata?.phone || '';
    profile.value.location = user.value.user_metadata?.location || 'Lilongwe';
    
    // Then fetch latest from API
    try {
      const { data } = await api.get('/auth/profile');
      if (data && data.user_metadata) {
        user.value = data;
        profile.value.full_name = data.user_metadata.full_name || '';
        profile.value.phone = data.user_metadata.phone || '';
        profile.value.location = data.user_metadata.location || 'Lilongwe';
        
        // Update local storage to keep it fresh
        localStorage.setItem('user', JSON.stringify(data));
      }
    } catch (e) {
      console.error("Failed to fetch latest profile:", e);
    }
  }
});

const saveProfile = async () => {
  saving.value = true;
  try {
    const { data } = await api.put('/auth/profile', profile.value);
    
    // Update local user object
    user.value = data;
    
    // Update local storage
    localStorage.setItem('user', JSON.stringify(data));
    
    // Notify other components (Navbar)
    window.dispatchEvent(new Event('user-updated'));
    
    alert('Profile updated successfully!');
  } catch (error) {
    console.error(error);
    alert('Failed to update profile');
  } finally {
    saving.value = false;
  }
};
</script>

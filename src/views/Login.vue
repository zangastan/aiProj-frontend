<template>
    <div>
  <div class=" flex flex-col max-w-92 m-auto mt-52 p-5 justify-around gap-5">
    <div class="mb-10">
      <h1 class="font-bold text-amber-900 text-center text-4xl font-sans">Login</h1>
    </div>

    <div>
      <InputFields
        placeholder="someone@example.com"
        type="text"
        v-model="formData.email"
      />
      <InputFields
        placeholder="password"
        type="password"
        v-model="formData.password"
      />
      <div class="m-auto mt-5">
        <button
          class="w-full p-2 font-bold text-md text-white bg-amber-900/60 rounded-xl transition-transform cursor-pointer hover:scale-102"
        >
          Login
        </button>
      </div>

      <div class="flex flex-row w-full mt-3 text-center justify-center gap-1">
        <p>You New?</p>
        <a class="underline font-bold" href="#">Register</a>
      </div>
    </div>
  </div>
    </div>

</template>

<script setup>
import { ref } from "vue";
import InputFields from "../components/InputFields.vue";

const formData = ref({
  email: "",
  password: "",
});
</script>
<style scoped>
    body {
        background-image: url('bg.jpg');
    }
</style>
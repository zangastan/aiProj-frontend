<template>
  <div class="w-md m-auto mt-10">
    <h1 class="text-xl font-bold text-amber-900 text-center mb-5">Items</h1>

    <!-- SHOW ALL ITEMS -->
    <div
      v-for="(item, index) in filteredItems('all')"
      :key="index"
      class="w-full p-3 text-center bg-white/70 mb-4 rounded-md flex flex-row justify-between items-center shadow"
    >
      <p class="text-lg font-semibold">
        {{ item.name }} <span class="text-amber-900">({{ item.cat }})</span>
      </p>

      <div class="flex flex-row gap-3">
        <button
          @click="selectItem(item)"
          class="bg-yellow-300 rounded-md px-4 py-1 font-bold text-black"
        >
          Edit
        </button>

        <button
          @click="deleteItem(index)"
          class="bg-red-500 rounded-md px-4 py-1 font-bold text-white"
        >
          Delete
        </button>
      </div>
    </div>

    <!-- EDIT FORM (ONLY WHEN USER SELECTS) -->
    <EditItem
      v-if="selectedItem"
      :item="selectedItem"
      @close="selectedItem = null"
      @save="updateItem"
    />
  </div>

  <PriceHistoryChart/>
</template>

<script setup>
import { ref, onMounted } from "vue";
import EditItem from "../components/EditItems.vue";
import PriceHistoryChart from "../components/charts/PriceHistoryChart.vue";
import api from "../api";

const items = ref([]);

onMounted(async () => {
  try {
    const { data } = await api.get('/ai/items');
    items.value = data;
  } catch (error) {
    console.error("Failed to fetch items:", error);
  }
});

const selectedItem = ref(null);

const filteredItems = (category = "all") => {
  if (category === "all") return items.value;
  return items.value.filter((item) => item.cat === category);
};

const selectItem = (item) => {
  selectedItem.value = { ...item }; // clone for editing
};

const updateItem = (updatedItem) => {
  const index = items.value.findIndex(
    (i) => i.name === updatedItem.originalName
  );

  if (index !== -1) {
    items.value[index].name = updatedItem.name;
    items.value[index].cat = updatedItem.cat;
  }

  selectedItem.value = null;
};

const deleteItem = (index) => {
  items.value.splice(index, 1);
};
</script>

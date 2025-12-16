<template>
  <div
    class="fixed inset-0 bg-black/40 flex items-center justify-center p-4"
  >
    <div class="bg-white p-6 rounded-xl w-full max-w-md shadow-xl">
      <h2 class="text-xl font-bold text-amber-900 mb-4 text-center">
        Edit Item
      </h2>

      <InputFields
        placeholder="Item name"
        v-model="editedItem.name"
        type="text"
      />

      <select
        v-model="editedItem.cat"
        class="w-full p-2 border-2 rounded-md border-amber-900 mb-3"
      >
        <option value="Food">Food</option>
        <option value="Health">Health</option>
      </select>

      <div class="flex justify-end gap-3 mt-5">
        <button
          @click="$emit('close')"
          class="bg-gray-400 px-4 py-2 rounded-md text-white font-bold"
        >
          Cancel
        </button>

        <button
          @click="submitEdit"
          class="bg-amber-900 px-4 py-2 rounded-md text-white font-bold"
        >
          Save
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import InputFields from "./InputFields.vue";

const props = defineProps({
  item: Object,
});

const emit = defineEmits(["save", "close"]);

const editedItem = ref({
  name: props.item.name,
  cat: props.item.cat,
  originalName: props.item.name, // to locate item in list
});

const submitEdit = () => {
  emit("save", editedItem.value);
};
</script>

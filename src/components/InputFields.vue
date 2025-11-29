<template>
  <div class="flex flex-col gap-3 mb-3">
    <!-- <label
          class="
            font-bold
          "
        
        
        >E-mail:</label> -->
    <input
      class="w-full p-2 border-1 rounded-md border-amber-900"
      :placeholder="placeholder"
      :type="type"
      :v-model="modelValue"
      required
    />
  </div>
</template>
<script setup>
import { ref, watch , defineEmits } from 'vue';

const props = defineProps({
    label: String,
    type: {
        type : String,
        default : "text"
    },
    placeholder: String,
    modelValue: String
})

</script>

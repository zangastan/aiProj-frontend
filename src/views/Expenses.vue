<template>
  <div class="max-w-full m-auto mt-10">

    <!-- <h1 class="mb-6 text-2xl font-bold text-amber-900 text-center">Expenses</h1> -->

    <!-- ADD EXPENSE FORM -->
    <div class="max-w-md p-5 mb-6 m-auto bg-white/50 rounded-xl shadow-md">
      <h2 class="mb-4 text-lg font-semibold text-amber-900">Add New Expense</h2>

      <!-- DATE + CATEGORY -->
      <div class="flex flex-row md:flex-row gap-4 mb-4">
        <InputFields
          placeholder="Choose date"
          type="date"
          v-model="form.date"
          class="w-full bg-white"
        />

        <InputFields
          placeholder="Category (e.g Food)"
          type="text"
          v-model="form.category"
          class="w-full bg-white"
        />
      </div>

      <!-- ITEM + AMOUNT -->
      <div class="flex flex-row md:flex-row gap-4 mb-4">
        <select
          v-model="form.item"
          class="w-full border border-amber-900 rounded-md bg-white"
        >
          <option value="">-- SELECT ITEM --</option>
          <option value="Rice">Rice</option>
          <option value="Maize">Maize</option>
          <option value="Sugar">Sugar</option>
        </select>

        <InputFields
          placeholder="Amount (MK)"
          type="number"
          v-model="form.amount"
          class="w-full bg-white"
        />
      </div>

      <div class="text-right">
        <button
          @click="addExpense"
          class="px-6 py-2 text-white font-bold bg-amber-900/60 rounded-md transition-transform hover:scale-105"
        >
          Add Expense
        </button>
      </div>
    </div>

    <!-- EXPENSE LIST -->
    <div class="max-w-md p-5 m-auto bg-white/50 rounded-xl shadow-md">
      <h2 class="mb-3 text-sm text-amber-900">Expenses List</h2>

      <table class="w-full border-collapse">
        <thead>
          <tr class="border-b border-amber-900">
            <th class="py-2 text-left">Category</th>
            <th class="py-2 text-left">Item</th>
            <th class="py-2 text-left">Amount</th>
            <th class="py-2 text-left">Date</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(expense, index) in expenses"
            :key="index"
            class="border-b"
          >
            <td class="py-2">{{ expense.category }}</td>
            <td class="py-2">{{ expense.item }}</td>
            <td class="py-2">MK {{ expense.amount }}</td>
            <td class="py-2">{{ expense.date }}</td>
          </tr>
        </tbody>
      </table>

      <p v-if="expenses.length === 0" class="mt-5 text-center text-gray-600">
        No expenses added yet.
      </p>

      <button
        class="cursor-pointer px-6 py-2 w-full mt-5 text-white font-bold bg-amber-900/70 rounded-md transition-transform hover:scale-105"
      >
        Expense Analysis
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import InputFields from "../components/InputFields.vue";

const form = ref({
  date: "",
  category: "",
  item: "",
  amount: "",
});

const expenses = ref([
  { date: "2025-01-01", category: "Food", item: "Rice", amount: "10000" },
]);

const addExpense = () => {
  if (!form.value.date || !form.value.category || !form.value.item || !form.value.amount) {
    alert("Fill all fields");
    return;
  }

  expenses.value.push({ ...form.value });

  form.value = {
    date: "",
    category: "",
    item: "",
    amount: "",
  };
};
</script>

<style scoped>
th,
td {
  padding: 0.5em;
}
</style>

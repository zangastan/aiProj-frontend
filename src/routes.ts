import { createRouter, createWebHistory } from "vue-router";
import PricePrediction from "./views/PricePrediction.vue";
import Expenses from "./views/Expenses.vue";
import Categories from "./views/Categories.vue";
import Login from "./views/Login.vue";

const routes = [
    { path: "/", component: PricePrediction, name: "priceprediction" },
    { path: "/expenses", component: Expenses, name: "Expenses Managment" },
    { path: "/prediction", component: PricePrediction, name: "Price Summary Prediction" },
    { path: "/login", component: Login, name: "login" },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;
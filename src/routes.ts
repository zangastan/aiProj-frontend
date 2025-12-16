import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "./views/Dashboard.vue";
import Expenses from "./views/Expenses.vue";
import Categories from "./views/Categories.vue";
import PricePrediction from "./views/PricePrediction.vue";
import Login from "./views/Login.vue";
import Register from "./views/Register.vue";
import Recommendations from "./views/Recommendations.vue";
import Advices from "./views/Advices.vue";
import FinancialHealth from "./views/FinancialHealth.vue";
import Profile from "./views/Profile.vue";

const routes = [
    { path: "/", redirect: "/dashboard" },
    { path: "/dashboard", component: Dashboard, name: "Dashboard", meta: { requiresAuth: true } },
    { path: "/expenses", component: Expenses, name: "Expenses Management", meta: { requiresAuth: true } },
    { path: "/categories", component: Categories, name: "Categories", meta: { requiresAuth: true } },
    { path: "/prediction", component: PricePrediction, name: "Price Summary Prediction", meta: { requiresAuth: true } },
    { path: "/login", component: Login, name: "Login" },
    { path: "/register", component: Register, name: "Register" },
    { path: "/recommendations", component: Recommendations, name: "Recommendations", meta: { requiresAuth: true } },
    { path: "/advices", component: Advices, name: "Advices", meta: { requiresAuth: true } },
    { path: "/financial-health", component: FinancialHealth, name: "Financial Health", meta: { requiresAuth: true } },
    { path: "/profile", component: Profile, name: "Profile", meta: { requiresAuth: true } },
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const isAuthenticated = localStorage.getItem('access_token');
    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/login');
    } else {
        next();
    }
});

export default router;
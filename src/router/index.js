import { createRouter,createWebHistory} from "vue-router";
import HomeViews from "@/views/HomeViews.vue";
import LoginView from "@/views/LoginView.vue";
import SignUpView from "@/views/SignUpView.vue";
const routes = [
  {
    path: '/',
    component : LoginView
  },
  {
    path: '/inscription',
    component : SignUpView
  },
  {
    path: '/home',
    component : HomeViews
  }
]


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
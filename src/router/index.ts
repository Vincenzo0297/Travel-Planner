import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../Home Page/Login Page/LoginPage.vue'
import RegisterPage from '../Home Page/Register Page/RegisterPage.vue'
import UserPage from '../User Page/UserPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginPage,
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterPage,
    },
    {
      path: '/planner',
      name: 'Planner',
      component: UserPage,
    },
  ],
})

export default router

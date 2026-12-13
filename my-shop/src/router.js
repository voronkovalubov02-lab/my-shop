import { createRouter, createWebHashHistory } from 'vue-router'

import AdminDashboard from './pages/AdminDashboard.vue'
import ManageProducts from './pages/ManageProducts.vue'
import ManageReviews from './pages/ManageReviews.vue'
import ProfilePages from './pages/ProfilePages.vue'
import LoginPage from './pages/LoginPage.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: LoginPage,
  },
  {
    path: '/login',
    redirect: '/',
  },
  {
    path: '/admin',
    component: AdminDashboard,
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/admin/products' },
      { path: 'products', component: ManageProducts, meta: { requiresAuth: true } },
      { path: 'reviews', component: ManageReviews, meta: { requiresAuth: true } },
    ],
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfilePages,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes,
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = Boolean(localStorage.getItem('authUser'))

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/')
  } else if (to.path === '/' && isAuthenticated) {
    next('/admin/products')
  } else {
    next()
  }
})

export default router
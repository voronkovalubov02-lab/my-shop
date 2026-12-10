import { createRouter, createWebHashHistory } from 'vue-router'

import AdminDashboard from './pages/AdminDashboard.vue'
import ManageProducts from './pages/ManageProducts.vue'
import ManageReviews from './pages/ManageReviews.vue'
import ProfilePages from './pages/ProfilePages.vue'
import LoginPage from './pages/LoginPage.vue'

const routes = [
  {
    path: '/',
    component: AdminDashboard,
    children: [
      { path: '', component: ManageProducts },
      { path: 'reviews', component: ManageReviews },
    ],
  },
  {
    path: '/admin',
    component: AdminDashboard,
    children: [
      { path: 'products', component: ManageProducts },
      { path: 'reviews', component: ManageReviews },
    ],
  },
  {path:'/login',component:LoginPage},
  {path:'/profile',component:ProfilePages}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes,
})

export default router
import { createRouter, createWebHistory } from 'vue-router'
import { defineAsyncComponent } from 'vue'

// Импорт компонентов с lazy loading
const HomeView = defineAsyncComponent(() => import('../views/HomeView.vue'))
const DoctorsView = defineAsyncComponent(() => import('../views/DoctorsView.vue'))
const AccountView = defineAsyncComponent(() => import('../views/AccountView.vue'))

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: 'Главная - Стоматология Вильдан' }
  },
  {
    path: '/doctors',
    name: 'Doctors',
    component: DoctorsView,
    meta: { title: 'Наши врачи - Стоматология Вильдан' }
  },
  {
    path: '/account',
    name: 'Account',
    component: AccountView,
    meta: { title: 'Личный кабинет - Стоматология Вильдан' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Изменение заголовка страницы
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Стоматология Вильдан'
  next()
})

export default router
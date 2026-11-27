import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { businesses, cases } from '../data/site'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/solutions', name: 'solutions', component: () => import('../views/SolutionsView.vue') },
  {
    path: '/solutions/:slug',
    name: 'business',
    component: () => import('../views/BusinessView.vue'),
    beforeEnter: (to) =>
      businesses.some((b) => b.id === to.params.slug) ? true : { path: '/solutions' },
  },
  { path: '/cases', name: 'cases', component: () => import('../views/CasesView.vue') },
  {
    path: '/cases/:id',
    name: 'case-detail',
    component: () => import('../views/CaseDetailView.vue'),
    beforeEnter: (to) =>
      cases.some((c) => c.id === to.params.id) ? true : { path: '/cases' },
  },
  { path: '/about', name: 'about', component: () => import('../views/AboutView.vue') },
  { path: '/contact', name: 'contact', component: () => import('../views/ContactView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (!to.hash) return { top: 0 }
    return new Promise((resolve) => {
      let tries = 0
      const findTarget = () => {
        const el = document.querySelector(to.hash)
        if (el) {
          const rect = el.getBoundingClientRect()
          const center = Math.max(96, (window.innerHeight - rect.height) / 2)
          resolve({ el, top: center, behavior: 'smooth' })
        } else if (tries < 60) {
          tries += 1
          window.setTimeout(findTarget, 50)
        } else {
          resolve({ top: 0 })
        }
      }
      findTarget()
    })
  },
})

export default router

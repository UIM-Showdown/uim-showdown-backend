import { createRouter, createWebHistory } from 'vue-router'

import CompetitionPage from '@/pages/competition-page.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: CompetitionPage }
  ],
})

export default router

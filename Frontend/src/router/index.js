import { createRouter, createWebHistory } from 'vue-router'

import home from '../pages/Home.vue'
import black_jack from '../pages/black_jack.vue'
import roulette from '../pages/roulette.vue'
import friends from '../pages/friends.vue'


const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/',
            component: home
        },
        {
            path: '/black_jack',
            component: black_jack
        },
		{
            path: '/roulette',
            component: roulette
        },
        {
            path: '/friends',
            component: friends
        }
    ]
})

export default router
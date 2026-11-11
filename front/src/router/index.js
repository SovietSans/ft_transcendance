import { createRouter, createWebHistory } from 'vue-router'

import home from '../pages/Home.vue'
import black_jack from '../pages/black_jack.vue'
import black_jack_game from '../pages/black_jack_game.vue'
import roulette from '../pages/roulette.vue'
import friends from '../pages/friends.vue'
import chats from '../pages/chats.vue'
import profile from '../pages/profile.vue'
import user_profile from '../pages/user_profile.vue'
import shop from '../pages/shop.vue'
import login from '../pages/login.vue'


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
            path: '/black_jack_game/:id',
            name: 'black_jack_game',
            component: black_jack_game
        },

		{
            path: '/roulette',
            component: roulette
        },
        {
            path: '/friends',
            component: friends
        },
        {
            path: '/chats',
            component: chats
        },
        {
            path: '/profile',
            component: profile
        },
        {
            path: '/user_profile',
            component: user_profile
        },
        {
            path: '/shop',
            component: shop
        },
        {
            path: '/login',
            component: login
        }
    ]
})

export default router
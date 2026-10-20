import { createRouter, createWebHistory } from 'vue-router'

import home from '../pages/Home.vue'
import black_jack from '../pages/black_jack.vue'
import black_jack_game from '../pages/black_jack_game.vue'
import roulette from '../pages/roulette.vue'
import friends from '../pages/friends.vue'
import chats from '../pages/chats.vue'
import profile from '../pages/profile.vue'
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

        // a voir si ca doit est accessible comme ca
        {
            path: '/black_jack_game/:id',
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
            path: '/shop',
            component: shop
        },

        // tmp normalement ca remplacera le /home
        // et ne sera plus accessible apres
        {
            path: '/login',
            component: login
        }
    ]
})

export default router
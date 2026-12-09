import { createRouter, createWebHistory } from 'vue-router'

import home from '../pages/Home.vue'
import black_jack from '../pages/black_jack.vue'
import black_jack_game from '../pages/black_jack_game.vue'
import friends from '../pages/friends.vue'
import chats from '../pages/chats.vue'
import profile from '../pages/profile.vue'
import users_profile from '../pages/users_profile.vue'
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
            path: '/users_profile',
            component: users_profile,
            component: () => import('@/pages/users_profile.vue')
        },
        {
            path: '/login',
            component: login
        }
    ]
})

export default router
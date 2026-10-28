<script setup>
import { API_URL } from '@/api'
import { ref, onMounted } from 'vue'

const nb_notif = ref(0)

async function count_notif()
{
	let count = 0

	nb_notif.value = 0
	const response = await fetch(`${API_URL}/notification/me`,
	{
		method: 'GET',
		credentials: 'include',
	})
	if (!response.ok)
	{
		throw new Error(response.status)
	}

	const notifications = await response.json()
	for (let i = 0; i < notifications.length; i++)
	{
		if (notifications[i].type !== 'other')
		{
			count++
		}
	}
	nb_notif.value = count
}

onMounted(count_notif)
 
const nb_notif_friends = ref(1)
const nb_notif_chats = ref(4)
</script>

<template>
	<nav>
		<ul>
			<li class="side-nav"><router-link to="/">home 🏠</router-link></li>
			<li class="side-nav"><router-link to="/friends">friends 👯🏿‍♂️​</router-link></li>
			<li class="side-nav"><router-link to="/chats">chats 👯🏿‍♂️​</router-link></li>
			<li class="side-nav"><router-link to="/profile">profile 👯🏿‍♂️​</router-link></li>
			<li class="side-nav"><router-link to="/shop">shop</router-link></li>
			
			<li class="games-menu">
				<a href="#" id="games-button">games</a>

				<ul class="game-list">
					<li><router-link to="/black_jack">Black Jack</router-link></li>
					<li><router-link to="/roulette">Roulette</router-link></li>
				</ul>
			</li>

		</ul>
		
		<div class="notif_friends" v-if="nb_notif_friends != 0">{{ nb_notif_friends < 10 ? nb_notif_friends : '9+' }}</div>
		<div class="notif_chats" v-if="nb_notif_chats != 0">{{ nb_notif_chats < 10 ? nb_notif_chats : '9+' }}</div>
	</nav>
</template>

<style scoped>
nav {
	position: fixed;
	top: 0;
	left: 0;
	
	width: 115px;
	height: 100vh;

	background-color: #383838;
} 

nav ul {
	list-style: none;
	padding: 0; 
	margin: 0;
}

nav li.side-nav {
	margin: 10px;
	margin-top: 20px;
}

nav li.games-menu {
	margin: 10px;
	margin-top: 20px;
}

ul.game-list {
	list-style: none;
    padding: 0;
    margin: 0;

	max-height: 0;
	overflow: hidden;

	transition: max-height 1s ease;
}

#games-button {
    position: relative;
}

#games-button::after {
    content: "";

    position: absolute;
    right: 8px;
    top: 50%;

    width: 0;
    height: 0;

    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    border-left: 7px solid white;

    transform: translateY(-50%);
    transition: transform 0.3s ease;
}

.games-menu:hover #games-button::after {
    transform: translateY(-50%) rotate(90deg);
}

li.games-menu:hover ul.game-list {
	max-height: 200px;
}

ul.game-list a {
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 0.2s ease, transform 0.5s ease;
}

li.games-menu:hover ul.game-list a {
    opacity: 1;
    transform: translateY(0);
}

nav a {
	display: block;
	color: white;
	text-decoration: none;
	background-color: #202020;
	padding: 10px;

    border-radius: 6px;
}

nav a:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.notif_friends {
	position: absolute;

	background-color: red;
	color: white;

	text-align: center;

	width: 20px;
	padding: 1px;
	padding-top: 2px;
	padding-bottom: 2px;

	top: 70px;
	left: 90px;

    border-radius: 50%;
}

div.notif_chats {
	position: absolute;

	background-color: red;
	color: white;

	text-align: center;

	width: 20px;
	padding: 1px;
	padding-top: 2px;
	padding-bottom: 2px;

	top: 129px;
	left: 90px;

    border-radius: 50%;
}
</style>
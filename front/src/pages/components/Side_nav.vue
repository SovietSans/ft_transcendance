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

const showSNav = ref(false)

function toggleSNav()
{
	showSNav.value = !showSNav.value
}
</script>

<template>
	<button @click="toggleSNav" class="open_snav" :class="{ bopen: showSNav }">
		{{ showSNav ? '<=' : '=>' }}
	</button>

	<nav :class="{ open: showSNav }">
		<ul>
			<li><router-link to="/">
				<p>{{ $t('sideNav.home') }}</p>
				<div class="home"></div>
			</router-link></li>

			<li><router-link to="/black_jack">{{ $t('sideNav.blackjack') }}</router-link></li>
			
			<li><router-link to="/friends">
				<p>{{ $t('sideNav.friends') }}</p>
				<div class="friends"></div>
			</router-link></li>

			<li><router-link to="/chats">
				<p>{{ $t('sideNav.chats') }}</p>
				<div class="chats"></div>
			</router-link></li>

			<li><router-link to="/profile">
				<p>{{ $t('sideNav.profile') }}</p>
				<div class="profile"></div>
			</router-link></li>

			<li><router-link to="/login">{{ $t('sideNav.login') }}</router-link></li>
		</ul>
		
		<div class="notif_friends" v-if="nb_notif_friends != 0">{{ nb_notif_friends < 10 ? nb_notif_friends : '9+' }}</div>
		<div class="notif_chats" v-if="nb_notif_chats != 0">{{ nb_notif_chats < 10 ? nb_notif_chats : '9+' }}</div>
	</nav>
</template>

<style scoped>
button.open_snav {
	position: fixed;
	top: 0;
	left: 0;

	display: none;

	color: white;
	background-color: #383838;
	
	padding: 10px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
	font-size: 20px;

	border: none;
	cursor: pointer;

	border-radius: 6px;

	z-index: 1000;
}

nav {
	position: fixed;
	top: 0;
	left: 0;
	
	width: 115px;
	height: 100vh;

	background-color: #383838;

	z-index: 1000;
} 

nav ul {
	list-style: none;
	padding: 0; 
	margin: 0;
}

nav li {
	margin: 10px;
	margin-top: 20px;
}

nav a {
	display: flex;
	
	text-decoration: none;
	color: white;

	background-color: #202020;

	padding: 10px;

    border-radius: 6px;
}

nav a:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

nav a p {
	padding: 0;
	margin: 0;
}

ul div {
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	margin-left: auto;
}

ul div.home {
	background-image: url("../../images/side_nav/home.png");

	height: 18px;
	width: 21px;
}

ul div.friends {
	background-image: url("../../images/side_nav/friends.png");

	height: 18px;
	width: 24px;
}

ul div.chats {
	background-image: url("../../images/side_nav/chats.png");

	height: 22px;
	width: 23px;
}

ul div.profile {
	background-image: url("../../images/side_nav/profile.png");

	height: 18px;
	width: 17px;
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

	top: 129px;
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

	top: 188px;
	left: 90px;

    border-radius: 50%;
}

@media screen and (max-width: 800px) {
	button.open_snav {
		display: block;
	}

	button.bopen {
		transform: translateX(115px);
        transition: transform 0.3s ease;
	}

	nav {
		transform: translateX(-100%);
        transition: transform 0.3s ease;
	}

	nav.open {
		transform: translateX(0);
	}
}
</style>
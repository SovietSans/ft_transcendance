<script setup>
import { API_URL, SOCKET } from '@/api'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const nb_notif_friends = ref(0)
const nb_notif_chats = ref(0)
const userId = ref(0)

async function me()
{
	const response = await fetch(`${API_URL}/users/me`,
	{
		method: 'GET',
		credentials: 'include',
	})
	if (!response.ok)
	{
		throw new Error(response.status)
	}

	const user = await response.json()
	userId.value = user.id
}

async function count_notif()
{
	nb_notif_chats.value = 0
	nb_notif_friends.value = 0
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
		switch (notifications[i].type)
		{
			case 'message' :
				nb_notif_chats.value = nb_notif_chats.value + 1
				break ;
			case 'friend_request' :
				nb_notif_friends.value = nb_notif_friends.value + 1
				break ;
			case 'invite_request' :
				nb_notif_friends.value = nb_notif_friends.value + 1
				nb_notif_chats.value = nb_notif_chats.value + 1
				break ;
			default :
				break ;
		}
	}
}

onMounted(me)
onMounted(count_notif)

const showSNav = ref(false)

function toggleSNav()
{
	showSNav.value = !showSNav.value
}

const showPrivPolicy = ref(false)
const showTermOService = ref(false)

async function onNotification(notif)
{
	if (notif.toUserId === userId.value)
	{
		switch (notif[i].type)
		{
			case 'message' :
				nb_notif_chats.value = nb_notif_chats.value + 1
				break ;
			case 'friend_request' :
				nb_notif_friends.value = nb_notif_friends.value + 1
				break ;
			case 'invite_request' :
				nb_notif_friends.value = nb_notif_friends.value + 1
				nb_notif_chats.value = nb_notif_chats.value + 1
				break ;
			default :
				break ;
		}
	}
}

const onConnect = () => console.log('socket connected', SOCKET.id)
const onError = (e) => console.log('socket error:', e.message)
const onAnyLog = (event, ...args) => console.log('socket event:', event, args)

onMounted(() => {
  if (!SOCKET.connected)
  {
    SOCKET.connect()
  }
  SOCKET.on('connect', onConnect)
  SOCKET.on('connect_error', onError)
  SOCKET.onAny(onAnyLog)
  SOCKET.on('message:new', onNotification)
})

onBeforeUnmount(() => {
  SOCKET.off('connect', onConnect)
  SOCKET.off('connect_error', onError)
  SOCKET.offAny(onAnyLog)
  SOCKET.off('message:new', onNotification)
})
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
		</ul>
		
		<div class="notif_friends" v-if="nb_notif_friends != 0">{{ nb_notif_friends < 10 ? nb_notif_friends : '9+' }}</div>
		<div class="notif_chats" v-if="nb_notif_chats != 0">{{ nb_notif_chats < 10 ? nb_notif_chats : '9+' }}</div>

		<ul class="bottom">
			<button @click="showPrivPolicy = true">Privacy Policy</button>
			<button @click="showTermOService = true">Terms of Service</button>
		</ul>
	</nav>

	<div v-if="showPrivPolicy" class="overlay">
		<div class="popup">
			<button class="close" @click="showPrivPolicy = false">Close</button>
			<h2>put Privacy Policy here</h2>
		</div>
	</div>

	<div v-if="showTermOService" class="overlay">
		<div class="popup">
			<button class="close" @click="showTermOService = false">Close</button>
			<h2>put Terms of Service here</h2>
		</div>
	</div>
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
	height: 100%;

	background-color: #383838;

	z-index: 1000;

	overflow-y: auto;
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

	height: 18px;
	width: 20px;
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

ul.bottom {
	position: absolute;

	bottom: 0;

    transition: transform 0.3s ease;
}

ul button {
	color: white;
	background-color: #202020;
	
	padding: 10px;
	
	text-decoration: none;
	text-align: left;

	border: none;
	cursor: pointer;

	border-radius: 6px;

	margin: 10px;

	z-index: 1000;
}

ul button:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}



div.overlay {
    position: fixed;

    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    background-color: rgba(0, 0, 0, 0.7);

    display: flex;
    justify-content: center;
    align-items: center;

    z-index: 1000;
}

div.popup {
    position: relative;

    width: 500px;
    max-width: 80%;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 6px;
}

button.close {
    position: absolute;

    top: 10px;
    right: 10px;

    background-color: #202020;
    color: white;

    border: none;

    padding: 8px 12px;

    cursor: pointer;

    border-radius: 6px;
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

@media screen and (max-height: 440px) {
	nav.open ul.bottom {
		/* transform: translateX(100%); */

		position: inherit;
		bottom: inherit;
	}
}
</style>
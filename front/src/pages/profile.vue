<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'

import { ref, onMounted } from 'vue'

const username = ref('')
const email = ref('')
const wallet = ref(0)

const error = ref(null)

async function profile()
{
	error.value = null

	try
	{
		const response_user = await fetch('http://localhost:3333/users/me', 
		{
			method: 'GET',
			credentials: 'include',
		})

		if (!response_user.ok)
		{
			const errorData = await response_user.json()
			throw new Error(errorData.message || 'conexion failed')
		}

		const data = await response_user.json()
		console.log('connected', data)

		username.value = data.username
		email.value = data.email

		const response_wallet = await fetch('http://localhost:3333/wallets/me', 
		{
			method: 'GET',
			credentials: 'include',
		})

		if (!response_wallet.ok)
		{
			const errorData = await response_wallet.json()
			throw new Error(errorData.message || 'conexion failed')
		}

		const data2 = await response_wallet.json()
		console.log('connected', data2)

		wallet.value = data2.balance
	}
	catch (err)
	{
		error.value = err.message
		console.error('Error:', err)
		console.error('Error:', err.message)
		console.error('STACK', err.stack)
		return
	}
}

onMounted(() => {profile()})

</script>

<template>
	<Side_nav/>

	<header>
		<h1>Profile</h1>
		<p>manage your profile</p>
	</header>

	<main>
		<h2>{{ username }}</h2>
		<h2>{{ email }}</h2>
		<h3>{{ wallet }} ₳</h3>
		<div class="change">
			<button>change username</button>
			<button>change mail</button>
			<button>change password</button>
		</div>

		<h2>Inventory</h2>
		<div class="inventory">
		<p>put inventory here</p>
		</div>

		<h2>Games history</h2>
		<div class="history">
		<p>put history here</p>
		</div>

		<div class="disconnect">
			<button @click="profile">Log out</button>
			<button class="delete">Delete account</button>
			<button @click="profile">button</button>
		</div>
	</main>

</template>

<style scoped>
header {
	text-align: center;
	margin-left: 115px;
	margin-right: 10px;
	margin-bottom: 30px;
	color: white;
}

header h1 {
	margin: 20px 0 0 0;
	font-size: 100px;
	padding-left: 20px;
	padding-right: 20px;
}

header p {
	margin: 0;
}



main {
	margin-left: 125px;
	margin-right: 10px;
	background-color: #383838;
	color: white;

	padding: 25px;

	border-radius: 6px;
}

h2 {
	margin: 0;
	margin-left: 7px;
	font-size: 45px;
}

h3 {
	margin: 7px;
	margin-top: 0;
	font-size: 20px;
}



div.change {
	margin: 10px;
	display: flex;
	gap: 10px;
}

div.change button {
	display: block;

	color: white;
	background-color: #202020;
	
	padding: 10px;
    width: 100%;

	margin-bottom: 30px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.change button:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}



div.inventory {
	background-color: #202020;
	margin: 10px;
	margin-bottom: 30px;

	padding: 10px;

    border-radius: 6px;
}



div.history {
	background-color: #202020;
	margin: 10px;
	margin-bottom: 30px;

	padding: 10px;

    border-radius: 6px;
}



div.disconnect {
	display: flex;
	gap: 10px;
	margin: 10px;
}

div.disconnect button {
	display: block;
	
	padding: 10px;
    width: 100%;

	margin-bottom: 10px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.disconnect button.delete {
	background-color: #c42d2d;
	color: white;
}

div.disconnect button.delete:hover {
	background-color: #ff0000;
	color: white;
}

div.disconnect button:hover {
	background-color: #979797;
	transition: 0.2s;
}

</style>
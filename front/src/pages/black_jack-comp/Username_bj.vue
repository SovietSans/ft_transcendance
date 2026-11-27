<script setup>
import { API_URL } from '@/api'

import { ref, onMounted } from 'vue'
import router from '@/router'

const username = ref('')
const wallet = ref(0)

async function profile()
{
	try
	{
		const response_user = await fetch(`${API_URL}/users/me`, 
		{
			method: 'GET',
			credentials: 'include',
		})

		if (!response_user.ok)
		{
			router.push('/login')
			return
		}

		const data = await response_user.json()

		username.value = data.username

		const response_wallet = await fetch(`${API_URL}/wallets/me`, 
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

		wallet.value = data2.balance
	}
	catch (err)
	{
		return
	}
}

onMounted(profile)

</script>

<template>
	<div class="profile">
		<router-link to="/profile">
			<div>
				<h2>{{ username }}</h2>
				<p>{{ wallet }}</p>
			</div>
			<div class="pp"></div>
		</router-link>
	</div>
</template>

<style scoped>
div.profile {
	text-align: right;

	position: fixed;
	right: 123px;
	top: 8px;
}

a {
	text-decoration: none;
	color: white;

	display: flex;
	gap: 10px;
}

div.profile h2 {
	margin: 0;
	font-size: 20px;
}

div.profile p {
	margin: 0;

	color: white;
}

div.pp {
	background-image: url("../../images/profile_picture.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	width: 50px;
	height: 50px;

    border-radius: 50%;
}

@media screen and (max-width: 800px) {
	div.profile {
		right: 48px;
	}
}
</style>
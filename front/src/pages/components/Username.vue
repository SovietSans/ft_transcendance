<script setup>
import { ref, onMounted } from 'vue'

const username = ref('')
const wallet = ref(0)

async function profile()
{
	try
	{
		const response_user = await fetch('https://localhost:3333/users/me', 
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
		// console.log('connected', data)

		username.value = data.username

		const response_wallet = await fetch('https://localhost:3333/wallets/me', 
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
		// console.log('connected', data2)

		wallet.value = data2.balance
	}
	catch (err)
	{
		// console.error('Error:', err)
		// console.error('Error:', err.message)
		// console.error('STACK', err.stack)
		return
	}
}

onMounted(profile)
</script>

<template>
	<div class="profile">
		<router-link to="/profile">{{ username }}</router-link>
		<p>{{ wallet }}</p>
	</div>
</template>

<style scoped>
div.profile {
	text-align: right;
}

div.profile a {
	margin: 0;
	font-size: 20px;
	text-decoration: none;

	color: white;
}

div.profile p {
	margin: 0;

	color: white;
}
</style>
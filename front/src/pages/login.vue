<script setup>
import Title from '@/pages/components/Title.vue'
import { ref } from 'vue'

const users = ref([])
const error = ref(null)

async function login()
{
	try
	{
		const response = await fetch('http://localhost:3333/users',
		{
		method: 'GET'
		})

		if (!response.ok)
		{
			throw new Error(`Erreur HTTP: ${response.status}`)
		}

		const data = await response.json()
		users.value = data
		console.log('Users reçus:', data)
	}
	catch (err)
	{
		error.value = err.message
		console.error('Erreur:', err)
	}
}

</script>

<template>
	<Title/>
	<div class="container">
		<div class="login">
			<h2>Log in</h2>
			<form>
				<label for="username">Username</label>
				<input type="username" placeholder="Enter your username here.">
			
				<label for="password">Password</label>
				<input type="password" placeholder="Enter your password here.">

				<button @click.prevent="login" id="button">test in</button>
			</form>
	
		</div>
	
		<div class="signup">
			<h2>Sign up</h2>
			<form>
				<label for="username">Create your username</label>
				<input type="username" placeholder="Enter your username here.">
			
				<label for="password">Create your Password</label>
				<input type="password" placeholder="Enter your password here.">
			
				<label for="password">Confirm your password</label>
				<input type="password" placeholder="Confirm your password here.">
				
				<router-link to="/" id="button">Sign up</router-link>
			</form>
	
		</div>
	</div>
</template>

<style scoped>
div.container {
	margin-top: 100px;
	display: flex;
}

div.login {
	background-color: #383838;
	padding: 20px;
	padding-top: 0;
	margin: 20px;
    width: 100%;
	height: 100%;

    border-radius: 6px;

}

div.signup {
	background-color: #383838;
	padding: 20px;
	padding-top: 0;
	margin: 20px;
    width: 100%;

    border-radius: 6px;
}

form {
	display: flex;
    flex-direction: column;
}

h2 {
	text-align: center;
	font-size: 50px;
	color: white;
}

label {
	color: white;
	margin-bottom: 8px;
    font-weight: bold;
	font-size: 20px;
}

input {
    padding: 10px;
    margin-bottom: 20px;

    border: 1px solid #ffffff;
	background-color: #a5a5a5;
    border-radius: 6px;

    font-size: 14px;
}

a {
	align-self: flex-end;

    padding: 10px;

	background-color: #202020;
    color: white;
	text-decoration: none;

    font-size: 16px;
    cursor: pointer;

    border-radius: 6px;
}
</style>
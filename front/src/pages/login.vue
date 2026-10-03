<script setup>
import Title from '@/pages/components/Title.vue'
import router from '@/router'

import { ref } from 'vue'

const email = ref('')
const password = ref('')

const error = ref(null)
const showErrorLogin = ref(false)
const showErrorSignup = ref(false)

async function login()
{
	error.value = null
	showErrorLogin.value = false
	showErrorSignup.value = false


	try
	{
		const response = await fetch('https://localhost:3333/login',
		{
			method: 'POST',
			credentials: 'include',
			headers:
			{
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(
			{
				'email': email.value,
				'password': password.value
			})
		})

		if (!response.ok)
		{
			const errorData = await response.json()
			throw new Error(errorData.message || 'conexion failed')
		}
		const data = await response.json()
		// console.log('connected', data)
		router.push('/')
	}
	catch(err)
	{
		error.value = "invalid identifier"

		showErrorLogin.value = true
		// console.error('Error:', err)
	}
}

const susername = ref('')
const semail = ref('')
const spassword = ref('')
const sconfirmpass = ref('')

async function signup()
{
	error.value = null
	showErrorLogin.value = false
	showErrorSignup.value = false

	try
	{
		if (spassword.value !== sconfirmpass.value)
		{
			error.value = 'password is not the same'
			// console.error('Error:', error.value)
			showErrorSignup.value = true
			return
		}
		const response = await fetch('https://localhost:3333/users', 
		{
			method: 'POST', 
			credentials: 'include',
			headers:
			{
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(
			{
				'username': susername.value,
				'email': semail.value,
				'password': spassword.value
			})
		})

		if (!response.ok)
		{
			throw new Error(response.status)
		}

		const data = await response.json()
		// console.log('Users create:', data)
		router.push('/')
	}
	catch(err)
	{
		if (err.message == 500)
		{
			error.value = "invalid identifier"
		}
		else if (err.message == 422)
		{
			error.value = "username too long or password too short"
		}
		else
		{
			error.value = "error type unknown"
		}

		showErrorSignup.value = true
		// console.error('Error:', err)
	}
}

</script>

<template>
	<Title/>
	<div class="container">
		<div class="login">
			<h2>Log in</h2>
			<p v-if="showErrorLogin">{{ error }}</p>
			<form @submit.prevent="login">
				<label for="login-email">Email</label>
				<input type="email"
					   v-model="email"
					   id="login-email"
					   placeholder="Enter your email here."
					   required>
			
				<label for="login-password">Password</label>
				<input type="password"
					   v-model="password"
					   id="login-password"
					   placeholder="Enter your password here."
					   required>

				<button type="submit">Log in</button>
			</form>
		
		</div>

		<div class="signup">
			<h2>Sign up</h2>
			<p v-if="showErrorSignup">{{ error }}</p>
			<form @submit.prevent="signup">
				<label for="signup-username">Create your username</label>
				<input type="text"
					   v-model="susername"
					   id="signup-username"
					   placeholder="Enter your username here."
					   required>
			
				<label for="signup-email">Enter a valid email</label>
				<input type="email"
					   v-model="semail"
					   id="signup-email"
					   placeholder="Enter your email here."
					   required>

				<label for="signup-password">Create your password</label>
				<input type="password"
					   v-model="spassword"
					   id="signup-password"
					   placeholder="Enter your password here."
					   required>

				<label for="signup-confirm-password">Confirm your password</label>
				<input type="password"
					   v-model="sconfirmpass"
					   id="signup-confirm-password"
					   placeholder="Confirm your password here."
					   required>

				<button type="submit">Sign up</button>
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

p {
    text-align: center;
    font-size: 20px;
    color: red;

    margin-bottom: 0;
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

button {
	align-self: flex-end;

	padding: 10px;

	background-color: #202020;
	color: white;
	text-decoration: none;

	font-size: 16px;
	cursor: pointer;

	border-radius: 6px;
	border: none;
}
</style>
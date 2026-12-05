<script setup>
import Title from '@/pages/components/Title.vue'
import router from '@/router'

import { ref } from 'vue'

const username = ref('')
const password = ref('')

const showErrorLogin = ref(false)

async function login()
{
	showErrorLogin.value = true
}

const susername = ref('')
const semail = ref('')
const spassword = ref('')
const sconfirmpass = ref('')

const showErrorSignup = ref(false)

async function signup()
{
	showErrorSignup.value = true
}
</script>

<template>
	<main>
		<Title/>
		
		<div class="container">
			<div class="login">
				<h2>Log in</h2>
				<p v-if="showErrorLogin">ceci est un test avec un message d'error plus long</p>
				<form @submit.prevent="login">
					<label for="login-username">Username</label>
					<input type="text"
						   v-model="username"
						   id="login-username"
						   placeholder="Enter your username here."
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
				<p v-if="showErrorSignup">ceci est un test avec un message d'error plus long</p>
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
	</main>
</template>

<style scoped>
div.container {
	display: flex;
	gap: 20px;

	margin-top: 0;
	margin-left: 50px;
	margin-right: 50px;
}

div.login {
	background-color: #383838;

	padding: 20px;
	padding-top: 0;

    width: 100%;
	height: 100%;

    border-radius: 6px;
}

div.signup {
	background-color: #383838;

	padding: 20px;
	padding-top: 0;
	
    width: 100%;
	height: 100%;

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

    border: 1px solid #202020;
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

@media screen and (max-width: 800px) {
	div.container {
		flex-direction: column;

		margin: 0;
		margin-right: 40px;
	}
}
</style>
<script setup>
import Title from '@/pages/components/Title.vue'

import { ref } from 'vue'

const username = ref('')
const password = ref('')

const users = ref([])
const error = ref(null)

function login()
{
    alert("Tentative de connexion")

    alert(username.value)
    alert(password.value)
}

const susername = ref('')
const semail = ref('')
const spassword = ref('')
const sconfirmpass = ref('')

async function signup()
{
	error.value = null
	if (spassword.value !== sconfirmpass.value)
	{
		error.value = 'password is not the same'
		return
	}

	try
	{
		const response = await fetch('http://localhost:3333/users', 
		{
			method: 'POST', 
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
			throw new Error(`Erreur HTTP: ${response.status}`)
    	}

		const data = await response.json()
    	console.log('Users create:', data)
		alert('user created')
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
            <form @submit.prevent="login">
                <label for="login-username">Username</label>
                <input type="text"
                       v-model="username"
                       placeholder="Enter your username here."
                       required>
            
                <label for="login-password">Password</label>
                <input type="password"
                       v-model="password"
                       placeholder="Enter your password here."
                       required>

                <button type="submit">Log in</button>
            </form>
    
        </div>

        <div class="signup">
            <h2>Sign up</h2>
            <form @submit.prevent="signup">
                <label for="signup-username">Create your username</label>
                <input type="text"
                       v-model="susername"
                       placeholder="Enter your username here."
                       required>
            
                <label for="signup-email">Enter a valid email</label>
                <input type="email"
                       v-model="semail"
                       placeholder="Enter your email here."
                       required>

                <label for="signup-password">Create your password</label>
                <input type="password"
                       v-model="spassword"
                       placeholder="Enter your password here."
                       required>

                <label for="signup-confirm-password">Confirm your password</label>
                <input type="password"
                       v-model="sconfirmpass"
                       placeholder="Confirm your password here."
                       required>

                <button @click.prevent="signup" type="submit">Sign up</button>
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
<script setup>
import { API_URL } from '@/api'
import Title from '@/pages/components/Title.vue'
import router from '@/router'

import { ref } from 'vue'


const email = ref('')
const password = ref('')

const error = ref(null)
const showErrorLogin = ref(false)
const showErrorSignup = ref(false)

const susername = ref('')
const semail = ref('')
const spassword = ref('')
const sconfirmpass = ref('')

async function login()
{
    error.value = null
    showErrorLogin.value = false
    showErrorSignup.value = false

    try
    {
        const response = await fetch(`${API_URL}/login`,
        {
            method: 'POST',
            credentials: 'include',
            headers:
            {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email.value,
                password: password.value
            })
        })

        if (!response.ok)
        {
            if (response.status === 401)
                throw new Error('errors invalid identifier')

            throw new Error('errors unknown')
        }

        router.push('/')
    }
    catch (err)
    {
        error.value = err.message || 'errors unknown'
        showErrorLogin.value = true
    }
}

async function signup()
{
    error.value = null
    showErrorLogin.value = false
    showErrorSignup.value = false

    try
    {
        if (spassword.value !== sconfirmpass.value)
        {
            error.value = 'errors password mismatch'
            showErrorSignup.value = true
            return
        }

        const response = await fetch(`${API_URL}/users`,
        {
            method: 'POST',
            credentials: 'include',
            headers:
            {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: susername.value,
                email: semail.value,
                password: spassword.value
            })
        })

        if (!response.ok)
        {
            if (response.status === 409)
                throw new Error('errors identifier already used')

            if (response.status === 422)
                throw new Error('errors username or Password')

            throw new Error('errors unknown')
        }

        router.push('/')
    }
    catch (err)
    {
        error.value = err.message || 'errors unknown'
        showErrorSignup.value = true
    }
}
</script>

<template>
	<Title/>
	<div class="container">
		<div class="login">
			<h2>{{ $t('login.logIn') }}</h2>
			<p v-if="showErrorLogin">{{ error }}</p>
			<form @submit.prevent="login">
				<label for="login-email">{{ $t('login.email') }}</label>
				<input type="email"
					   v-model="email"
					   id="login-email"
					   :placeholder="$t('login.emailPlaceholder')"
					   required>

				<label for="login-password">{{ $t('common.password') }}</label>
				<input type="password"
					   v-model="password"
					   id="login-password"
					   :placeholder="$t('common.passwordPlaceholder')"
					   required>

				<button type="submit">{{ $t('login.logIn') }}</button>
			</form>
		
		</div>

		<div class="signup">
			<h2>{{ $t('login.signUp') }}</h2>
			<p v-if="showErrorSignup">{{ error }}</p>
			<form @submit.prevent="signup">
				<label for="signup-username">{{ $t('login.createUsername') }}</label>
				<input type="text"
					   v-model="susername"
					   id="signup-username"
					   :placeholder="$t('login.usernamePlaceholder')"
					   required>

				<label for="signup-email">{{ $t('login.validEmail') }}</label>
				<input type="email"
					   v-model="semail"
					   id="signup-email"
					   :placeholder="$t('login.emailPlaceholder')"
					   required>

				<label for="signup-password">{{ $t('login.createPassword') }}</label>
				<input type="password"
					   v-model="spassword"
					   id="signup-password"
					   :placeholder="$t('common.passwordPlaceholder')"
					   required>

				<label for="signup-confirm-password">{{ $t('login.confirmPassword') }}</label>
				<input type="password"
					   v-model="sconfirmpass"
					   id="signup-confirm-password"
					   :placeholder="$t('login.confirmPasswordPlaceholder')"
					   required>

				<button type="submit">{{ $t('login.signUp') }}</button>
			</form>
		
		</div>
	</div>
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

@media screen and (max-width: 800px) {
	div.container {
		flex-direction: column;

		margin: 0;
		margin-right: 40px;
	}
}
</style>
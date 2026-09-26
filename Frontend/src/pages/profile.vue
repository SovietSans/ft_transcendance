<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import router from '@/router'

import { ref, onMounted } from 'vue'

// const username = ref('')
// const email = ref('')
// const wallet = ref(0)

// const error = ref(null)

// async function profile()
// {
// 	error.value = null

// 	try
// 	{
// 		const response_user = await fetch('http://localhost:3333/users/me', 
// 		{
// 			method: 'GET',
// 			credentials: 'include',
// 		})

// 		if (!response_user.ok)
// 		{
// 			const errorData = await response_user.json()
// 			throw new Error(errorData.message || 'conexion failed')
// 		}

// 		const data = await response_user.json()
// 		console.log('connected', data)

// 		username.value = data.username
// 		email.value = data.email

// 		const response_wallet = await fetch('http://localhost:3333/wallets/me', 
// 		{
// 			method: 'GET',
// 			credentials: 'include',
// 		})

// 		if (!response_wallet.ok)
// 		{
// 			const errorData = await response_wallet.json()
// 			throw new Error(errorData.message || 'conexion failed')
// 		}

// 		const data2 = await response_wallet.json()
// 		console.log('connected', data2)

// 		wallet.value = data2.balance
// 	}
// 	catch (err)
// 	{
// 		error.value = err.message
// 		console.error('Error:', err)
// 		console.error('Error:', err.message)
// 		console.error('STACK', err.stack)
// 		return
// 	}
// }



const showUsername = ref(false)

function openUsername() {
    showUsername.value = true
}
function closeUsername() {
    showUsername.value = false
}

const showEmail = ref(false)

function openEmail() {
    showEmail.value = true
}
function closeEmail() {
    showEmail.value = false
}

const showPassword = ref(false)

function openPassword() {
    showPassword.value = true
}
function closePassword() {
    showPassword.value = false
}



// onMounted(profile)

// async function logout()
// {
// 	error.value = null

// 	try
// 	{
// 		const response = await fetch('http://localhost:3333/users/logout', 
// 		{
// 			method: 'POST',
// 			credentials: 'include',
// 		})

// 		if (!response.ok)
// 		{
// 			const errorData = await response.json()
// 			throw new Error(errorData.message || 'log out failed')
// 		}
// 		router.push('/login')
// 	}
// 	catch(err)
// 	{
// 		error.value = err.message
// 		console.error('Error:', err)
// 		return
// 	}
// }



const showDelete = ref(false)

function openDelete() {
    showDelete.value = true
}
function closeDelete() {
    showDelete.value = false
}

// async function delete_profile()
// {
// 	error.value = null

// 	try
// 	{
// 		const response = await fetch('http://localhost:3333/users/me', 
// 		{
// 			method: 'DELETE',
// 			credentials: 'include',
// 		})

// 		if (!response.ok)
// 		{
// 			const errorData = await response.json()
// 			throw new Error(errorData.message || 'deletion failed')
// 		}

// 		// const data = await response.json() //pas sur, car je supprime le conte
// 		// console.log('destroy', data)
// 		router.push('/login')
// 	}
// 	catch(err)
// 	{
// 		error.value = err.message
// 		console.error('Error:', err)
// 		return
// 	}
// }

</script>

<template>
	<Side_nav/>

	<header>
		<h1>Profile</h1>
		<p>manage your profile</p>
	</header>

	<main>
		<h2>Thomas</h2>
		<h3>bob@bob.bob</h3>
		<h3>731 ₳</h3>
		<div class="change">
			<button @click="openUsername">change username</button>
			<button @click="openEmail">change mail</button>
			<button @click="openPassword">change password</button>
		</div>

		<h2>Inventory</h2>
		<div class="inventory">
			<p>put inventory here</p>
		</div>

		<h2>Games history</h2>
		<div class="history">
			<p>put history here</p>
		</div>

		<div class="buttons">
			<button class="confirm" @click="logout">Log out</button>
			<button class="delete" @click="openDelete">Delete account</button>
		</div>
	</main>



	<div v-if="showUsername" class="overlay">
        <div class="popup">
			<h2>Change username</h2>
			<form @submit.prevent="">
				<label for="new-username">New username</label>
				<input type="text"
					   v-model="newUsername"
					   id="new-usernam"
					   placeholder="Enter your new username here"
					   required>
			</form>

			<div class="buttons">
				<button class="close" @click="closeUsername">
					Give up
				</button>
				<button class="confirm" type="submit">
					Confirm
				</button>
			</div>
        </div>
    </div>

	<div v-if="showEmail" class="overlay">
        <div class="popup">
			<h2>Change email</h2>
			<form @submit.prevent="">
				<label for="new-email">New email</label>
				<input type="email"
					   v-model="newEmail"
					   id="new-email"
					   placeholder="Enter your new email here"
					   required>
			</form>

			<div class="buttons">
				<button class="close" @click="closeEmail">
					Give up
				</button>
				<button class="confirm" type="submit">
					Confirm
				</button>
			</div>
        </div>
    </div>

	<div v-if="showPassword" class="overlay">
        <div class="popup">
			<h2>Change password</h2>
			<form @submit.prevent="">
				<label for="old-password">Old password</label>
				<input type="password"
					   v-model="oldPassword"
					   id="old-password"
					   placeholder="Enter your old password here"
					   required>

				<label for="new-password">New password</label>
				<input type="password"
					   v-model="newPassword"
					   id="new-password"
					   placeholder="Enter your new password here"
					   required>

				<label for="confirm-new-password">Confirm new password</label>
				<input type="password"
					   v-model="confirmPassword"
					   id="confirm-new-password"
					   placeholder="Confirm your new password here"
					   required>
			</form>

			<div class="buttons">
				<button class="close" @click="closePassword">
					Give up
				</button>
				<button class="confirm" type="submit">
					Confirm
				</button>
			</div>
        </div>
    </div>

	<div v-if="showDelete" class="overlay">
        <div class="popup">
			<h2 >Do you realy want to delete your profile ?</h2>
			<div class="buttons">
				<button class="close" @click="closeDelete">
					No i don't
				</button>
				<button class="delete" @click="delete_profile">
					Yes i do
				</button>
			</div>
        </div>
    </div>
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



div.buttons {
	display: flex;
	gap: 10px;
	margin: 0 10px 0 10px;
}

div.buttons button {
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

div.buttons button.close {
    background-color: #202020;
    color: white;
}

div.buttons button.close:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.buttons button.confirm {
    background-color: white;
    color: black;
}

div.buttons button.confirm:hover {
	background-color: #979797;
	transition: 0.2s;
}

div.buttons button.delete {
	background-color: #c42d2d;
	color: white;
}

div.buttons button.delete:hover {
	background-color: #ff0000;
	color: white;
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

    width: 80%;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 10px;
}

div.popup h2 {
	text-align: center;
	margin-bottom: 20px;
}

div.popup form {
	display: flex;
	flex-direction: column;
}

div.popup label {
	color: white;
	margin: 8px;
	font-weight: bold;
	font-size: 20px;
}

div.popup input {
	padding: 10px;
	margin: 8px;
	margin-top: 0;
	margin-bottom: 20px;

	border: 1px solid black;
	background-color: #a5a5a5;
	border-radius: 6px;

	font-size: 14px;
}
</style>
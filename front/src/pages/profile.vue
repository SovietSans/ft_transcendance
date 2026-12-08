<script setup>
import { API_URL } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import { ref, onMounted } from 'vue'

import { ref, onMounted } from 'vue'

const fileInput = ref(null)

const preview = ref(null)
const selectedFile = ref(null)

const isDragging = ref(false)

const username = ref('')
const email = ref('')
const password = ref('')
const wallet = ref(0)

const newUsername = ref('')
const newEmail = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const profilePicture = ref(new URL(
	`../images/profile_picture.webp`,
	import.meta.url).href)

function selectFile(file)
{
	if (!file) return

	if (!file.type.startsWith('image/'))
	{
		alert('Veuillez sélectionner une image.')
		return
	}

	if (file.size > 5 * 1024 * 1024)
	{
		alert('L’image ne doit pas dépasser 5 Mo.')
		return
	}

	if (preview.value)
	{
		URL.revokeObjectURL(preview.value)
	}

	selectedFile.value = file
	preview.value = URL.createObjectURL(file)
}

function handleDrop(event)
{
	isDragging.value = false
	selectFile(event.dataTransfer.files[0])
}

function handleFileInput(event)
{
	selectFile(event.target.files[0])
}

function removeImage()
{
	if (preview.value)
	{
		URL.revokeObjectURL(preview.value)
	}

	preview.value = null
	selectedFile.value = null

	if (fileInput.value)
	{
		fileInput.value.value = ''
	}
}

const showPP = ref(false)

function changePP()
{
	if (profilePicture.value)
	{
        URL.revokeObjectURL(profilePicture.value)
    }
    profilePicture.value = URL.createObjectURL(selectedFile.value)

	removeImage()

	showPP.value = false
}

const showErrorUsername = ref(false)
const showErrorEmail = ref(false)
const showErrorPassword = ref(false)

const error = ref(null)

async function profile()
{
	error.value = null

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
		email.value = data.email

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
		error.value = err.message
		return
	}
}

onMounted(profile)

async function api()
{
	const response = await fetch(`${API_URL}/users/api_key`,
	{
		method: 'POST',
		credentials: 'include',
		headers:
		{
			'Content-Type': 'application/json'
		},
	})
	if (response.ok)
	{
		const api = await response.json()
		alert(api.apiKey)
	}
}

const showUsername = ref(false)

function closeUsername() {
    showUsername.value = false
	showErrorUsername.value = false
	showErrorEmail.value = false
	showErrorPassword.value = false
}

const showEmail = ref(false)

function closeEmail() {
    showEmail.value = false
	showErrorUsername.value = false
	showErrorEmail.value = false
	showErrorPassword.value = false
}

const showPassword = ref(false)

function closePassword() {
    showPassword.value = false
	showErrorUsername.value = false
	showErrorEmail.value = false
	showErrorPassword.value = false
}

async function change_user(change_password)
{
	error.value = null

	showErrorUsername.value = false
	showErrorEmail.value = false
	showErrorPassword.value = false

	try
	{
		const body = {}

		if (change_password)
		{
			if (newPassword.value !== confirmPassword.value)
			{
				error.value = 'password is not the same'
				showErrorPassword.value = true
				return
			}
			body.oldPassword = password.value
			body.password = newPassword.value
		}
		else
		{
			if (newUsername.value)
				body.username = newUsername.value
			if (newEmail.value)
				body.email = newEmail.value
		}

		const response = await fetch(`${API_URL}/users/me`,
		{
			method: 'PUT',
			credentials: 'include',
			headers:
			{
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(body)
		})

		if (!response.ok)
		{
			const errorData = await response.json() // a voir
			throw new Error(response.status)
		}
		location.reload()
	}
	catch(err)
	{
		if (err.message == 500)
		{
			error.value = "invalid identifier"
		}
		else if (err.message == 422 && change_password)
		{
			error.value = "password too short"
		}
		else if (err.message == 422)
		{
			error.value = "username too long"
		}
		else if (err.message == 401)
		{
			error.value = "password incorect"
		}
		else
		{
			error.value = "error type unknown"
		}

		showErrorUsername.value = true
		showErrorEmail.value = true
		showErrorPassword.value = true
	}
}

async function logout()
{
	error.value = null

	try
	{
		const response = await fetch(`${API_URL}/users/logout`, 
		{
			method: 'POST',
			credentials: 'include',
		})

		if (!response.ok)
		{
			const errorData = await response.json()
			throw new Error(errorData.message || 'log out failed')
		}
		router.push('/login')
	}
	catch(err)
	{
		error.value = err.message
		return
	}
}


const showDelete = ref(false)

async function delete_profile()
{
	error.value = null

	try
	{
		const response = await fetch(`${API_URL}/users/me`, 
		{
			method: 'DELETE',
			credentials: 'include',
		})

		if (!response.ok)
		{
			const errorData = await response.json()
			throw new Error(errorData.message || 'deletion failed')
		}
		router.push('/login')
	}
	catch(err)
	{
		error.value = err.message
		or('Error:', err)
		return
	}
}

</script>

<template>
	<Side_nav/>

	<header>
		<h1>Profile</h1>
		<p>manage your profile</p>
	</header>

	<main>
		<div class="profile">
			<button class="pp" @click="showPP = true" :style="{ backgroundImage: `url(${profilePicture})` }"></button>
			<div>
				<h2>{{ username }}</h2>
				<h3>{{ email }}</h3>
				<h3>{{ wallet }} ₳</h3>
			</div>
		</div>
		<button class="api" @click="api">Generate API key</button>
		<div class="change">
			<button @click="showUsername = true">change username</button>
			<button @click="showEmail = true">change mail</button>
			<button @click="showPassword = true">change password</button>
		</div>
		<div class="change">
			<button :class="{selected: language === 'english'}" @click="language = 'english'">
				<div class="english"></div>
				<p>English</p>
			</button>
			<button :class="{selected: language === 'french'}" @click="language = 'french'">
				<div class="french"></div>
				<p>Français</p>
			</button>
			<button :class="{selected: language === 'spanish'}" @click="language = 'spanish'">
				<div class="spanish"></div>
				<p>Español</p>
			</button>
		</div>

		<h2>Last 20 bets:</h2>
		<div class="history">
			<div class="rounds"
				v-for="(round, index) in rounds"
				:key="index">
					<p>{{ round }}</p>
					<div class="lines"
						:style="{height: `${round / 4}px`, backgroundColor: index - 1 >= 0 ? (round > rounds[index - 1] ? 'green' : (round === rounds[index - 1] ? '#383838' : 'red')) : '#383838'}">
					</div>
			</div>
		</div>

		<div class="buttons">
			<button class="confirm" @click="logout">Log out</button>
			<button class="delete" @click="showDelete = true">Delete account</button>
		</div>
	</main>



	<div v-if="showPP" class="overlay">
		<div class="popup">
			<h2>change profile picture</h2>

			<div class="upload-zone"
				:class="{ dragging: isDragging, 'has-image': preview }"
				@dragover.prevent="isDragging = true"
				@dragleave.prevent="isDragging = false"
				@drop.prevent="handleDrop($event)"
				@click="fileInput.click()">

				<input ref="fileInput"
					type="file"
					accept="image/*"
					hidden
					@change="handleFileInput($event)"/>

				<div v-if="preview" class="upload-content">
					<img :src="preview" class="preview"/>
					<p>{{ selectedFile.name }}</p>

					<div class="buttons">
						<button type="button" @click.stop="removeImage" class="close">delete image</button>
					</div>
				</div>

				<div v-else class="upload-content">
					<div class="image"></div>
					<h3>Drag and drop your image here</h3>
					<p>or click to select a file</p>
				</div>
			</div>

			<div class="buttons">
				<button @click="showPP = false" class="close">Give up</button>
				<button @click="changePP" class="confirm">Confirm</button>
			</div>
		</div>
	</div>



	<div v-if="showUsername" class="overlay">
        <div class="popup">
            <h2>Change username</h2>
			<p v-if="showErrorUsername">{{ error }}</p>
            <form @submit.prevent="change_user(false)">
                <label for="new-username">New username</label>
                <input type="text"
                       v-model="newUsername"
                       id="new-username"
                       placeholder="Enter your new username here"
                       required>

				<div class="buttons">
					<button class="close" type="button" @click="closeUsername">
						Give up
					</button>
					<button class="confirm" type="submit">
						Confirm
					</button>
				</div>
            </form>
        </div>
    </div>

    <div v-if="showEmail" class="overlay">
        <div class="popup">
            <h2>Change email</h2>
			<p v-if="showErrorEmail">{{ error }}</p>
            <form @submit.prevent="change_user(false)">
                <label for="new-email">New email</label>
                <input type="email"
                       v-model="newEmail"
                       id="new-email"
                       placeholder="Enter your new email here"
                       required>
				
				<div class="buttons">
					<button class="close" type="button" @click="closeEmail">
						Give up
					</button>
					<button class="confirm" type="submit">
						Confirm
					</button>
				</div>
            </form>
        </div>
    </div>

	<div v-if="showPassword" class="overlay">
        <div class="popup">
            <h2>Change password</h2>
			<p v-if="showErrorPassword">{{ error }}</p>
            <form @submit.prevent="change_user(true)">
                <label for="password">password</label>
                <input type="password"
                       v-model="password"
                       id="password"
                       placeholder="Enter your password here"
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

				<div class="buttons">
					<button class="close" type="button" @click="closePassword">
						Give up
					</button>
					<button class="confirm" type="submit">
						Confirm
					</button>
				</div>
            </form>
        </div>
    </div>

    <div v-if="showDelete" class="overlay">
        <div class="popup">
            <h2 >Do you realy want to delete your profile ?</h2>
            <div class="buttons">
                <button class="close" @click="showDelete = false">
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
	margin-left: 155px;
	margin-right: 40px;
	margin-bottom: 30px;
	color: white;
}

header h1 {
	margin: 0;
	font-size: 100px;
	padding-left: 20px;
	padding-right: 20px;
}

header p {
	margin: 0;
}



main {
	margin-left: 155px;
	margin-right: 40px;
	background-color: #383838;
	color: white;

	padding: 25px;

	border-radius: 6px;

	position: relative;
}

div.profile {
	display: flex;
	gap: 10px;
}

button.pp {
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	border: none;
    cursor: pointer;

	width: 120px;
	height: 120px;

    border-radius: 50%;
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

button.api {	
	padding: 10px;

	margin-bottom: 10px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;

	position: absolute;
	top: 35px;
	right: 35px;

	background-color: #202020;
	color: white;
}

button.api:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}



div.change {
	margin: 10px;
	display: flex;
	gap: 10px;
}

div.change button {
	display: flex;
	justify-content: center;
	gap: 10px;

	color: white;
	background-color: #202020;
	
	padding: 10px;
    width: 100%;
	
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

div.change button.selected {
    background-color: #808080;
}

div.change div {
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 18px;
}

div.change div.english {
	background-image: url("../images/English_flag.webp");

	width: 30px;
}

div.change div.french {
	background-image: url("../images/French_flag.webp");

	width: 27px;
}

div.change div.spanish {
	background-image: url("../images/Spanish_flag.svg");

	width: 27px;
}

div.change p {
	padding: 0;
	margin: 0;
}



div.history {
	background-color: #202020;

	margin: 10px;
	padding: 10px;

    border-radius: 6px;

	display: flex;
	align-items: flex-end;
	justify-content: space-around;
	gap: 10px;

	overflow-x: auto;
}

div.rounds {
	width: 100%;
}

div.rounds p {
	text-align: center;
}

div.lines {
	width: 100%;
	min-width: 30px;
	max-height: 400px;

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
	background-color: rgb(255, 0, 0);
	color: white;
}

div.buttons button.delete:hover {
	background-color: rgb(170, 1, 1);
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

    width: 40%;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 10px;
}

div.popup h2 {
	text-align: center;
	margin-bottom: 20px;
}

div.popup p {
    text-align: center;
    font-size: 20px;
    color: red;

    margin-bottom: 0;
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



div.upload-zone {
	min-height: 220px;

	border: 2px dashed #202020;
	border-radius: 6px;

	display: flex;
	justify-content: center;
	align-items: center;
	text-align: center;

	cursor: pointer;

	padding: 20px;

	margin-bottom: 20px;
}

div.upload-zone.dragging {
	border-color: #4c4c4c;
	background: #4c4c4c40;
	transition: 0.2s;
}

div.upload-zone.has-image {
	flex-direction: column;
	gap: 12px;
}

div.upload-zone:hover {
	border-color: #4c4c4c;
	background: #4c4c4c40;
	transition: 0.2s;
}

img.preview {
	width: 120px;
	height: 120px;

	border-radius: 50%;
}

div.upload-content p {
	color: white;
	font-size: 17px;

	margin: 0;
}

div.upload-content button {
	margin-top: 10px;
}

div.image {
	background-image: url("../images/drag_and_drop.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 50px;
	width: 50px;

	margin: auto;
	margin-bottom: 20px;
}



@media screen and (max-width: 800px) {
	main {
		margin-left: 0px;
		margin-right: 0px;
	}

	header {
		margin-left: 0px;
		margin-right: 0px;
		margin-top: 50px;
	}

	header h1 {
		font-size: 40px;
	}

	header p {
		font-size: 20px;
	}

	div.profile {
		margin-top: 50px;
	}

	div.popup {
		width: 80%;
	}
}
</style>
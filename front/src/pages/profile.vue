<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import ImageUploader from '@/pages/components/ImageUploader.vue'
import { ref } from 'vue'

const profilePicture = ref(null)
const profilePictureUrl = ref(`http://localhost:5173/src/images/profile_picture.webp`)

const handleImageSelected = (file) =>
{
	profilePicture.value = file

	if (profilePictureUrl.value)
	{
        URL.revokeObjectURL(profilePictureUrl.value)
    }

    if (file)
	{
        profilePictureUrl.value = URL.createObjectURL(file)
    }
	else
	{
        profilePictureUrl.value = null
    }

	console.log('Image récupérée :', file)
}

const showPP = ref(false)
const showUsername = ref(false)
const showEmail = ref(false)
const showPassword = ref(false)
const showDelete = ref(false)

const showErrorUsername = ref(false)

function Uerr() {
	if (showErrorUsername.value)
	{
		showErrorUsername.value = false
		showUsername.value = false
	}
	else
	{
		showErrorUsername.value = true
	}
}

const showErrorEmail = ref(false)

function Eerr() {
	if (showErrorEmail.value)
	{
		showErrorEmail.value = false
		showEmail.value = false
	}
	else
	{
		showErrorEmail.value = true
	}
}

const showErrorPassword = ref(false)

function Perr() {
	if (showErrorPassword.value)
	{
		showErrorPassword.value = false
		showPassword.value = false
	}
	else
	{
		showErrorPassword.value = true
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
			<button class="pp" @click="showPP = true" :style="{ backgroundImage: `url(${profilePictureUrl})` }"></button>
			<div>
				<h2>Thomas</h2>
				<h3>bob@bob.bob</h3>
				<h3>731 ₳</h3>
			</div>
		</div>
		<button class="api">Generate API key</button>
		<div class="change">
			<button @click="showUsername = true">change username</button>
			<button @click="showEmail = true">change mail</button>
			<button @click="showPassword = true">change password</button>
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
			<button class="delete" @click="showDelete = true">Delete account</button>
		</div>
	</main>



	<div v-if="showPP" class="overlay">
		<div class="popup">
			<h2>change profile picture</h2>

			<ImageUploader @image-selected="handleImageSelected"/>

			<button v-if="profilePicture" @click="console.log(profilePicture), showPP = false">Confirm</button>
		</div>
	</div>



	<div v-if="showUsername" class="overlay">
        <div class="popup">
			<h2>Change username</h2>
			<p v-if="showErrorUsername">ceci est un test avec un message d'error plus long</p>
			<form @submit.prevent="Uerr">
				<label for="new-username">New username</label>
				<input type="text"
					   v-model="newUsername"
					   id="new-usernam"
					   placeholder="Enter your new username here"
					   required>

				<div class="buttons">
					<button class="close" type="button" @click="showUsername = false">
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
			<p v-if="showErrorEmail">ceci est un test avec un message d'error pour le mail</p>
			<form @submit.prevent="Eerr">
				<label for="new-email">New email</label>
				<input type="email"
					   v-model="newEmail"
					   id="new-email"
					   placeholder="Enter your new email here"
					   required>

				<div class="buttons">
					<button class="close" type="button" @click="showEmail = false">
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
			<p v-if="showErrorPassword">ceci est un test avec un message d'error Paaaassssssswooord</p>
			<form @submit.prevent="Perr">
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
					
				<div class="buttons">
					<button class="close" type="button" @click="showPassword = false">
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
</style>
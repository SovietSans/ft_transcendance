<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import { ref } from 'vue'

const choices = ref([
	`../images/cards/Spades/Ace_of_Spades.png`,
	`../images/cards/Spades/Jack_of_Spades.png`,
	`../images/cards/Hearts/Queen_of_Hearts.png`,
	`../images/cards/Diamonds/King_of_Diamonds.png`,
	`../images/cards/Clubs/King_of_Clubs.png`
])

const choicesUrl = ref([])

for(let i = 0; i < 5; i++)
{
	choicesUrl.value.push(
		new URL(choices.value[i], import.meta.url).href
	)
}

const profilePicture = ref(new URL(choices.value[0], import.meta.url).href)
const showPP = ref(false)

function changePP(choice)
{
	profilePicture.value = new URL(choice, import.meta.url).href

	showPP.value = false;
}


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



const language = ref('english')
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

		<div class="buttons">
			<button class="confirm" @click="logout">Log out</button>
			<button class="delete" @click="showDelete = true">Delete account</button>
		</div>
	</main>



	<div v-if="showPP" class="overlay">
		<div class="popup">
			<h2>change profile picture</h2>
			<div class="choices">
				<div class="choice"
					 v-for="choice in choicesUrl"
					 :key="choice"
					 @click="changePP(choice)"
					 :style="{backgroundImage: `url(${choice})`}">
				</div>
			</div>
			<div class="buttons">
				<button @click="showPP = false" class="close">Give up</button>
			</div>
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

    width: 600px;
    max-width: 80%;
	max-height: 700px;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 6px;

	overflow-y: auto;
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

div.choices {
	display: flex;
	justify-content: center;
	gap: 10px;

	margin-bottom: 20px;
}

div.choice {
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	border: none;
    cursor: pointer;

	width: 100px;
	height: 100px;

	min-width: 100px;
	min-height: 100px;

    border-radius: 50%;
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

	div.change {
		flex-direction: column;
		margin-bottom: 30px;
	}

	div.buttons {
		flex-direction: column;
	}

	div.profile {
		margin-top: 50px;
	}

	div.popup {
		width: 80%;
	}

	div.choices {
		overflow-x: auto;
	}
}
</style>
<script setup>
import { API_URL } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'
import Username from '@/pages/black_jack-comp/Username_bj.vue'
import Header from '@/pages/black_jack-comp/Header_bj.vue'

import router from '@/router'

import { ref } from 'vue'
import Black_jack_game from './black_jack_game.vue'

const servList = ref([])

const showCreate = ref(false)

function openCreate() {
	showCreate.value = true
}
function closeCreate() {
	showCreate.value = false
}

const servChosen = ref(null)

const showJoin = ref(false)


async function openJoin()
{
	const response = await fetch(`${API_URL}/rooms`,
	{
		method: 'GET'
	})

	if (!response.ok)
	{
		console.error('fail load serv')
		return
	}
	servList.value = await response.json()
	
	showJoin.value = true
}


function closeJoin()
{
	showJoin.value = false
}

async function join(list)
{
	const response =  await fetch(`${API_URL}/rooms/${list.id}/join`,
	{
		method: 'POST',
		credentials: 'include',
		headers:
		{
			'Content-Type': 'application/json'
		},
	})
	if (!response.ok)
	{
		const data = response.json()
		console.error('error:', data)
		return
	}
	console.log('test avant push')
	router.push(`Black_jack_game/${list.id}`)
	console.log('test apres push')
}

const showErrorCreate = ref(false)

const serverName = ref('')

const visibility = ref(false)
const maxPlayers = ref(1)

async function create_room()
{
	const response = await fetch(`${API_URL}/rooms`,
	{
		method: 'POST',
		credentials: 'include',
		headers:
		{
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(
		{
			'serverName': serverName.value,
			'maxPlayers': maxPlayers.value,
			'visibility': visibility.value
		})
	})

	if (!response.ok)
	{
		const errorData = await response.json()
		console.log('Error', errorData)

		showErrorCreate.value = true
	}
	else
	{
		const data = await response.json()
		console.log('room created', data)
		router.push({ name: 'black_jack_game', params: {id : data.id}})
	}
}

</script>

<template>
	<Side_nav/>
	<Side_nav_game/>
	<Username/>
	<Header/>

	<div class="play">
		<RouterLink to="/black_jack_game/1">
			<h3>
				Play
			</h3>
			<p>
				quick launch, join a random public server
			</p>
		</RouterLink>
		<button @click="openCreate">
			<h3>
				Create
			</h3>
			<p>
				create your own public or private game.
			</p>
		</button>
		<button @click="openJoin">
			<h3>
				Join
			</h3>
			<p>
				join the game you want, friends or randoms
			</p>
		</button>
	</div>

	<div v-if="showCreate" class="overlay">
		<div class="popup">
			<h2>Create</h2>
			<p class="error" v-if="showErrorCreate">name already in use</p>
			<form @submit.prevent="create_room">
				<label for="server-name">Server name</label>
				<input type="text"
					   v-model="serverName"
					   id="server-name"
					   placeholder="Enter the server's name here">
				<p>Server visibility</p>
				<div class="visibility">
					<button type="button"
							:class="{ selected: visibility === false }"
							@click="visibility = false"
							>Public</button>

					<button type="button"
							:class="{ selected: visibility === true }"
							@click="visibility = true"
							>Private</button>
				</div>

				<label for="max-player" class="rangeselect">Select the maximum number of player</label>
				<input type="range"
						v-model="maxPlayers"
						id="max-player"
						min="1"
						max="5"
						class="range">
				<span>{{ maxPlayers }} player{{ maxPlayers > 1 ? 's' : '' }}</span>
				
				<div class="buttons">
					<button class="close" type="button" @click="closeCreate">
						Give up
					</button>
					<button class="confirm" type="submit">
						Confirm
					</button>
				</div>
			</form>
		</div>
	</div>

	<div v-if="showJoin" class="overlay">
		<div class="popup">
			<h2>Join</h2>
			<div class="serv_list">
				<div class="serv"
					 v-for="serv in servList"
					 :key="serv"
					 :class="{ chosen: servChosen === serv}"
					 @click="servChosen = serv">
						<p class="servname">{{ serv.name }}</p>
						<p class="players">{{ serv.players }}/{{ serv.maxPlayers }}</p>
				</div>
			</div>

			<div class="buttons">
				<button class="close" type="button" @click="closeJoin">
					Close
				</button>
				<button class="confirm" type="submit" @click="join(servChosen)">
					Join
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
div.play {
	margin-left: 155px;
	margin-top: 415px;
	margin-right: 155px;
	display: flex;
	gap: 40px;
}

div.play a {
	display: block;

	color: white;
	background-color: #383838;

	padding: 30px;
	width: 100%;

	text-decoration: none;
	text-align: center;

	border-radius: 6px;
}

div.play a:hover {
	background-color: #4e4e4e;
	transition: 0.2s;
}

div.play button {
	display: block;

	color: white;
	background-color: #383838;
	
	padding: 30px;
	width: 100%;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
	font-size: inherit;

	border: none;
	cursor: pointer;

	border-radius: 6px;
}

div.play button:hover {
	background-color: #4e4e4e;
	transition: 0.2s;
}

div.play h3 {
	font-size: 25px;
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
	margin: 0;
	text-align: center;
	margin-bottom: 20px;
	font-size: 45px;
}

div.popup p {
	color: white;
	margin: 8px;
	font-weight: bold;
	font-size: 20px;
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

div.popup p {
	color: white;
	margin: 8px;
	font-weight: bold;
	font-size: 20px;
}

div.popup p.error {
    text-align: center;
    font-size: 20px;
    color: red;

    margin-bottom: 0;
}



div.popup div.visibility {
    display: flex;
    gap: 10px;
	margin: 0 10px 0 10px;
}

div.popup div.visibility button {
    background-color: #202020;
    color: white;

	display: block;
	
	padding: 10px;
	width: 100%;

	margin-bottom: 20px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
	font-size: inherit;

	border: none;
	cursor: pointer;

	border-radius: 6px;
}

div.popup div.visibility button.selected {
    background-color: white;
	color: black;
}

div.popup div.visibility button:hover {
    background-color: #4c4c4c;
}

div.popup div.visibility button.selected:hover {
    background-color: #979797;
}



div.popup input.range {
	margin-bottom: 0;

	appearance: none;
    -webkit-appearance: none;

    height: 1px;

    background: #202020;
    border-radius: 6px;

	cursor: pointer;
}

div.popup input.range::-webkit-slider-thumb {
	-webkit-appearance: none;
    appearance: none;

    width: 22px;
    height: 22px;

    border-radius: 50%;
    border: 3px solid white;

    background: #383838;

    cursor: grab;
}

div.popup input.range::-webkit-slider-thumb:active {
    cursor: grabbing;
}

div.popup span {
	margin-bottom: 20px;
	margin-left: 10px;
}



div.popup div.serv_list {
	margin: 10px;
	margin-bottom: 20px;

	max-height: 500px;
	overflow-y: auto;

	display: flex;
	flex-direction: column;
	gap: 10px;
}

div.popup div.serv {
    background: #202020;
	position: relative;

    border-radius: 6px;
}

div.popup div.serv:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.popup div.serv.chosen {
	background-color: white;
}

div.popup div.serv.chosen p {
	color: black;
}

div.popup div.serv p.servname {
	margin-left: 15px;
}

div.popup div.serv p.hostname {
	position: absolute;
	top: 0;
	left: 50%;
	transform: translate(-50%, 0);
}

div.popup div.serv p.players {
	position: absolute;
	top: 0;
	right: 5px;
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
</style>
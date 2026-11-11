<script setup>
import { ref } from 'vue'

const showInvite = ref(false)

const friendList = ref ([])

friendList.value.push("friend 1")
friendList.value.push("friend 2")

const mode = ref('host')
</script>

<template>
	<main>
		<div class="auth">
			<button v-if="mode === 'spectator'" class="confirm" @click="mode = 'guest'">play</button>
			<button v-if="mode === 'guest' || mode === 'host'" class="close" @click="mode = 'spectator'">spectate</button>
			<button class="confirm" @click="showInvite = true">invite</button>
			<button class="close">leave</button>
			<button v-if="mode === 'host'" class="delete">close game</button>
		</div>

		<div v-if="showInvite" class="overlay">
			<div class="popup">
				<button @click="showInvite = false">close</button>
				<h2>Invite your friends</h2>
		
				<div class="friends_list">
					<div class="friend"
						v-for="friend in friendList"
						:key="friend">
							<p>{{ friend }}</p>
							<button>invite</button>
					</div>
				</div>
			</div>
		</div>
	</main>
</template>

<style scoped>
div.auth {
	position: absolute;
	right: 10px;
	bottom: 10px;

	width: 95px;

	display: flex;
	flex-direction: column;
    gap: 20px;
}

div.auth button {
	display: block;

    padding: 10px;
	
	text-decoration: none;
	text-align: left;
	
	font-family: inherit;
	font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.auth button.close {
    background-color: #202020;
    color: white;
}

div.auth button.close:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.auth button.confirm {
    background-color: white;
    color: black;
}

div.auth button.confirm:hover {
	background-color: #979797;
	transition: 0.2s;
}

div.auth button.delete {
	background-color: rgb(255, 0, 0);
	color: white;
}

div.auth button.delete:hover {
	background-color: rgb(170, 1, 1);
	transition: 0.2s;
}



div.overlay {
	position: fixed;
	
	top: 17px;
	left: 130px;

	z-index: 1000;
}

div.popup {
	padding: 10px;

	width: 550px;
	max-height: 300px;

	background-color: #383838CC;
	color: white;

	position: relative;

    border-radius: 6px;
}

div.popup button {
    position: absolute;

    top: 10px;
    right: 10px;

    background-color: #202020CC;
    color: white;

    border: none;
    cursor: pointer;

    padding: 8px 12px;

    border-radius: 6px;
}

div.popup h2 {
	margin: 0;
	text-align: center;
	margin-bottom: 20px;
	font-size: 25px;
}

div.friends_list {
	display: flex;
	flex-direction: column;
	gap: 10px;

	max-height: 250px;

	overflow-y: auto;

    border-radius: 6px;
}

div.friend {
	background-color: #202020CC;

	width: 100% - 10px;

	padding: 10px 10px 10px;

	border-radius: 6px;

	position: relative;
}

div.friend button {
	position: absolute;
	right: 5px;
	top: 5px;

	padding: 5px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;

	background-color: #FFFFFFCC;
    color: black;
}

div.friend button:hover {
	background-color: #979797;
	transition: 0.2s;
}

div.friend p {
	margin: 0;
}
</style>
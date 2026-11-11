<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/roulette-comp/Side_nav_ro.vue'
import Username from '@/pages/components/Username.vue'

import { ref } from 'vue'

//aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa

const showCreate = ref(false)

function openCreate() {
    showCreate.value = true
}
function closeCreate() {
    showCreate.value = false
}

const showJoin = ref(false)

function openJoin() {
    showJoin.value = true
}
function closeJoin() {
    showJoin.value = false
}
</script>

<template>
	<Side_nav/>
	<Side_nav_game/>
	<div class="username"><Username/></div>

	<header>
		<h1>Roulette</h1>
		<p>Bet on numbers or groups, if your bet wins, you collect the winnings.</p>
	</header>

	<div class="play">
		<a href="">
			<h3>
				Play
			</h3>
			<p>
				quick launch, join a random public server
			</p>
		</a>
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
            <button class="close" @click="closeCreate">
                Close
            </button>
            <h2>Create</h2>
            <p>
                mettre les parametrages de creation, la creation, et faire rejoindre le serv automatiquement
            </p>
        </div>
    </div>

	<div v-if="showJoin" class="overlay">
        <div class="popup">
            <button class="close" @click="closeJoin">
                Close
            </button>
            <h2>Join</h2>
            <p>
                mettre la liste des servers qu'on peut join, les partie d'amis en priorité
            </p>
        </div>
    </div>
</template>

<style scoped>
div.username {
	margin-right: 125px;
}

header {
	text-align: center;
	margin-left: 115px;
	margin-right: 115px;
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

    width: 500px;
    max-width: 80%;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 10px;
}

button.close {
    position: absolute;

    top: 10px;
    right: 10px;

    background-color: #202020;
    color: white;

    border: none;

    padding: 8px 12px;

    cursor: pointer;
}
</style>
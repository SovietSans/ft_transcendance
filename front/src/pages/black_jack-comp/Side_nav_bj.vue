<script setup>
import { ref } from 'vue'

const showTuto = ref(false)
const showRules = ref(false)

const showSNav = ref(false)

function toggleSNav()
{
	showSNav.value = !showSNav.value
}
</script>

<template>
    <button @click="toggleSNav" class="open_snav" :class="{ bopen: showSNav }">
		{{ showSNav ? '=>' : '<=' }}
	</button>

	<nav :class="{ open: showSNav }">
		<ul>
			<li>
				<button @click="showTuto = true">
					tutorial
				</button>
			</li>
			<li>
				<button @click="showRules = true">
					rules
				</button>
			</li>
		</ul>
	</nav>

	<div v-if="showTuto" class="overlay">
        <div class="popup">
            <button class="close" @click="showTuto = false">
                Close
            </button>
            <h2>Tutorial</h2>
            <p>how to join, create, bet and play BlackJack</p>

			<h3>Join or Create</h3>
			<p>--- Click on 'create' --- <br> to open the game creation popup,
				in which you can chose the visibility of your game: <br>
				- a 'public' server can be join by anyone as long as it's not full, <br>
				- a 'private' server can only be join with the right password
				set durring the server creation.
				<br> <br>
				In the 'Server name' section you have to put a unique name for your server,
				it will be visible by every users no matter the visibility of the server,
				please do not put something hurtful or offensive.
				<br> <br>
				Next you have to choose the number of players in your server,
				minimum 1 and maximum 5, it's not important if it's not full
				<br> <br>
				To finish click on 'create' to create and automaticly join the game
				as the host of the server.
				<br> <br>
				--- Click on 'Join' ---<br> to see the list of server currently open,
				you can see the server names, the number of players in it over the maximum
				and if there is a padlock, it indicate if the server is private
				and it will ask you the password before joining.
				<br> <br>
				Select the server you want to join and click on 'join',
				if the server is public it will instantly join the server,
				if it's private it will open a new popup and ask you the password,
				you can join only with the right one obviously.
			</p>

			<h3>In game Roles</h3>
			<p>in a game there is 3 roles: <br>
				- 'Host' manage the server, he created it and can close it when he want,
				if he leave or become spectator, a new host is choose
				and if there is nobody left in the server, it close automaticly <br>
				- 'Guest' juste play the game, and can leave or become spectator at anytime, <br>
				- 'spectator' juste see the game and can become a guest if there is room.
				<br> <br>
				to change your role from guest/host to spectator you can click on 'spectate'
				and click on 'play' to go from spectator to guest only
			</p>

			<h3>Time to Bet</h3>

			<h3>How to Play</h3>
        </div>
    </div>

	<div v-if="showRules" class="overlay">
        <div class="popup">
            <button class="close" @click="showRules = false">
                Close
            </button>
            <h2>Rules</h2>
            <p>
                mettre les Rules black jack
            </p>
        </div>
    </div>
</template>

<style scoped>
button.open_snav {
	position: fixed;
	top: 0;
	right: 0;

	display: none;

	color: white;
	background-color: #383838;
	
	padding: 10px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
	font-size: 20px;

	border: none;
	cursor: pointer;

	border-radius: 6px;

	z-index: 1000;
}

nav {
	position: fixed;
	top: 0;
	right: 0;
	
	width: 115px;
	height: 100vh;

	background-color: #383838;

	z-index: 1000;
}

nav ul {
	list-style: none;
	padding: 0; 
	margin: 0;
}

nav li {
	margin: 10px;
	margin-top: 20px;
}

nav button {
    display: block;
    width: 100%;

    color: white;
	font-family: inherit;
    font-size: inherit;
    text-align: left;
	
    background-color: #202020;

    padding: 10px;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

nav button:hover {
	background-color: #4c4c4c;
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
	margin: 0;

	font-size: 45px;
}

div.popup h3 {
	margin: 0;

	font-size: 35px;
}

div.popup p {
	margin: 0;
	margin-bottom: 20px;

	font-size: 18px;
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

    border-radius: 6px;
}

@media screen and (max-width: 800px) {
	button.open_snav {
		display: block;
	}

	button.bopen {
		transform: translateX(-115px);
        transition: transform 0.3s ease;
	}

	nav {
		transform: translateX(100%);
        transition: transform 0.3s ease;
	}

	nav.open {
		transform: translateX(0);
	}
}
</style>
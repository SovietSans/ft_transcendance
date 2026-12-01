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
					{{ $t('blackjackSideNav.tutorial') }}
				</button>
			</li>
			<li>
				<button @click="showRules = true">
					{{ $t('blackjackSideNav.rules') }}
				</button>
			</li>
		</ul>
	</nav>

	<div v-if="showTuto" class="overlay">
        <div class="popup">
            <button class="close" @click="showTuto = false">
                {{ $t('common.close') }}
            </button>
            <h2>{{ $t('blackjackSideNav.tutorial') }}</h2>
            <p>
                {{ $t('blackjackSideNav.tutorialText') }}
            </p>
        </div>
    </div>

	<div v-if="showRules" class="overlay">
        <div class="popup">
            <button class="close" @click="showRules = false">
                {{ $t('common.close') }}
            </button>
            <h2>{{ $t('blackjackSideNav.rules') }}</h2>
            <p>
                {{ $t('blackjackSideNav.rulesText') }}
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

    width: 500px;
    max-width: 80%;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 6px;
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
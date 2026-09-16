<script setup>
import { ref } from 'vue'

const showTuto = ref(false)

function openTuto() {
    showTuto.value = true
}
function closeTuto() {
    showTuto.value = false
}

const showRules = ref(false)

function openRules() {
    showRules.value = true
}
function closeRules() {
    showRules.value = false
}
</script>

<template>
	<nav>
		<ul>
			<li>
				<button @click="openTuto">
					tutorial
				</button>
			</li>
			<li>
				<button @click="openRules">
					Rules
				</button>
			</li>
		</ul>
	</nav>

	<div v-if="showTuto" class="overlay">
        <div class="popup">
            <button class="close" @click="closeTuto">
                Close
            </button>
            <h2>Tutorial</h2>
            <p>
                mettre le Tutorial black jack
            </p>
        </div>
    </div>

	<div v-if="showRules" class="overlay">
        <div class="popup">
            <button class="close" @click="closeRules">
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
nav {
	position: fixed;
	top: 0;
	right: 0;
	
	width: 115px;
	height: 100vh;

	background-color: #383838;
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
<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'

import { ref } from 'vue'

const friend = ref(false)
const blocked = ref(false)

const showDelete = ref(false)
</script>

<template>
	<Side_nav/>
	<Username/>

	<header>
		<h1>{{ $t('usersProfile.title') }}</h1>
		<p>{{ $t('usersProfile.subtitle') }}</p>
	</header>

	<main>
		<div class="profile">
			<div class="pp"></div>
			<div>
				<h2>Username</h2>
				<h3>waaAAAAAALLlleet ₳</h3>
			</div>
		</div>

		<div class="change">
			<button class="close" @click="">{{ $t('usersProfile.sendMessage') }}</button>
			<button v-if="!blocked" class="delete" @click="blocked = true">{{ $t('usersProfile.block') }}</button>
			<button v-else class="close" @click="blocked = false">{{ $t('usersProfile.unblock') }}</button>
			<button v-if="!friend" class="confirm" @click="friend = true">{{ $t('common.addFriend') }}</button>
			<button v-else class="delete" @click="showDelete = true">{{ $t('usersProfile.removeFriend') }}</button>
		</div>

		<h2>{{ $t('common.inventory') }}</h2>
		<div class="inventory">
			<p>{{ $t('common.inventoryTodo') }}</p>
		</div>

		<h2>{{ $t('common.gamesHistory') }}</h2>
		<div class="history">
			<p>{{ $t('common.historyTodo') }}</p>
		</div>
	</main>

	<div v-if="showDelete" class="overlay">
        <div class="popup">
			<h2 >{{ $t('usersProfile.removeConfirm') }}</h2>
			<div class="change">
				<button class="close" @click="showDelete = false">{{ $t('common.noIDont') }}</button>
				<button class="delete" @click="friend = false, showDelete = false">{{ $t('common.yesIDo') }}</button>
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

div.pp {
	background-image: url("../images/profile_picture.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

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



div.change {
	margin: 10px;
	display: flex;
	gap: 10px;
}

div.change button {
	display: block;
	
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

div.change button.close {
    background-color: #202020;
    color: white;
}

div.change button.close:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.change button.confirm {
    background-color: white;
    color: black;
}

div.change button.confirm:hover {
	background-color: #979797;
	transition: 0.2s;
}

div.change button.delete {
	background-color: rgb(255, 0, 0);
	color: white;
}

div.change button.delete:hover {
	background-color: rgb(170, 1, 1);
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

div.popup div.change {
	margin: 0;
}

div.popup div.change button {
	margin: 0;
}



@media screen and (max-width: 800px) {
	main {
		margin-left: 45px;
	}

	header {
		margin-left: 45px;
	}
}
</style>
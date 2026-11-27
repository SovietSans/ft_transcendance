<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'

import { ref } from 'vue'

const userList = ref([])
const friendList = ref([])
const invitationList = ref([])

userList.value.push("name here")
friendList.value.push(["name here", false])
friendList.value.push(["name here", false])
friendList.value.push(["name here", false])
invitationList.value.push(["name here", false])
invitationList.value.push(["name here", true])
</script>

<template>
	<Side_nav/>
	<Username/>
	
	<header>
		<h1>Friends</h1>
		<p>search, find, make and manages your friends</p>
	</header>

	<main>
		<div class="container">
			<div class="container_friend_list">
				<h2>Friends list</h2>

				<div class="lim">
					<div class="friend_list"
						 v-for="friend in friendList"
						 :key="friend">
							<router-link to="/users_profile">
								<div class="pp"></div>
								<p>{{ friend[0] }}</p>
							</router-link>
							<div class="buttons">
								<button v-if="!friend[1]" @click="friend[1] = true" class="not_ok">remove</button>
								<button v-if="friend[1]" @click="" class="not_ok">confirm</button>
								<button v-if="friend[1]" @click="friend[1] = false" class="normal">give up</button>
							</div>
					</div>
				</div>
			</div>
		
			<div class="add_friend">
				<h2>Search friends</h2>
				<form @submit.prevent="search_friends">
					<input type="text"
						   v-model="username"
						   id="search-friends"
						   placeholder="Enter your friends username here">
					<button type="submit" >search</button>
				</form>

				<div class="lim">
					<div class="username_list"
						 v-for="user in userList"
						 :key="user">
							<router-link to="/users_profile">
								<div class="pp"></div>
								<p>{{ user }}</p>
							</router-link>
							<button @click="">add friend</button>
					</div>
				</div>
			</div>
	
			<div class="invitation">
				<h2>Invitation and friend request</h2>

				<div class="lim">
					<div class="invitation_list"
						 v-for="invitation in invitationList">
							<router-link to="/users_profile">
								<div class="pp"></div>
								<p>{{ invitation[0] }} {{ invitation[1] ? 'want to be your friend' : 'invites you to play' }}</p>
							</router-link>
							<div class="buttons">
								<button @click="" v-if="!invitation[1]" class="ok">join</button>
								<button @click="" v-if="invitation[1]" class="ok">accept</button>
								<button @click="" v-if="!invitation[1]" class="not_ok">refuse</button>
								<button @click="" v-if="invitation[1]" class="not_ok">refuse</button>
							</div>
					</div>
				</div>
			</div>
		</div>
	</main>
</template>

<style scoped>
header {
	text-align: center;
	margin-left: 115px;
	margin-right: 10px;
	margin-bottom: 30px;
	color: white;
}

header h1 {
	margin: 0;
	font-size: 100px;
	padding-left: 20px;
	padding-right: 20px;
}

p {
	margin: 0;
}



main {
	margin-left: 155px;
	margin-top: 50px;
	margin-right: 40px;
}

div.container {
	display: grid;
	grid-template-columns: 1fr 1fr;
	grid-template-rows: 1fr 1fr;
	gap: 20px;

	height: 700px;
}

h2 {
	font-size: 25px;
	margin-bottom: 0;
}

div.lim {
	display: flex;
	flex-direction: column;
	gap: 10px;

	overflow-y: auto;

    border-radius: 6px;
}

div.lim p {
	margin: 5px 0;
}

div.pp {
	background-image: url("../images/profile_picture.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	width: 28px;
	height: 28px;

    border-radius: 50%;
}



div.container_friend_list {
	padding: 25px;
	padding-top: 1px;

	color: white;
	background-color: #383838;

	grid-column: 1;
  	grid-row: 1 / 3;

	border-radius: 6px;

	display: flex;
	flex-direction: column;
	gap: 10px;
}

div.friend_list {
	background-color: #202020;

	width: 100% - 10px;

	padding: 5px;

	border-radius: 6px;

	position: relative;
	display: flex;
}

a {
	display: flex;
	gap: 5px;

	text-decoration: none;
	color: white;
}

div.buttons {
	position: absolute;
	right: 5px;
	top: 5px;

	display: flex;
	gap: 5px;
}

div.buttons button {
	padding: 5px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}



div.add_friend {
	padding: 25px;
	padding-top: 1px;

	color: white;
	background-color: #383838;

	grid-column: 2;
	grid-row: 1;

	border-radius: 6px;

	display: flex;
	flex-direction: column;
	gap: 10px;

	overflow: auto;
}

form {
	display: flex;
	gap: 10px;
	margin-bottom: 10px;
}

input {
	padding: 10px;

	border: 1px solid black;
	background-color: #a5a5a5;
	border-radius: 6px;

	font-size: 14px;

	width: 100%;
}

form button {
	padding: 10px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;

	background-color: #202020;
    color: white;
}

form button:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.username_list {
	background-color: #202020;

	width: 100% - 10px;

	padding: 5px;

	border-radius: 6px;

	position: relative;
	display: flex;
}

div.username_list button {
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

	background-color: white;
    color: black;
}

div.username_list button:hover {
	background-color: #979797;
	transition: 0.2s;
}



div.invitation {
	padding: 25px;
	padding-top: 1px;

	color: white;
	background-color: #383838;

	grid-column: 2;
	grid-row: 2;

	border-radius: 6px;

	display: flex;
	flex-direction: column;
	gap: 10px;

	overflow-y: auto;
}

div.invitation_list {
	background-color: #202020;

	width: 100% - 10px;

	padding: 5px;

	border-radius: 6px;	

	position: relative;
	display: flex;
}

div.buttons {
	position: absolute;
	right: 5px;
	top: 5px;

	display: flex;
	gap: 5px;
}

div.buttons button {
	padding: 5px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.buttons button.ok {
	background-color: rgb(8, 170, 8);
}

div.buttons button.ok:hover {
	background-color: rgb(1, 120, 1);
	transition: 0.2s;
}

div.buttons button.not_ok {
	background-color: rgb(255, 0, 0);
	color: white;
}

div.buttons button.not_ok:hover {
	background-color: rgb(170, 1, 1);
	transition: 0.2s;
}

div.buttons button.normal {
	background-color: white;
}

div.buttons button.normal:hover {
	background-color: #979797;
	transition: 0.2s;
}



@media screen and (max-width: 800px) {
	main {
		margin-left: 45px;
	}

	header {
		margin-left: 45px;
	}

	div.container {
		display: flex;
		flex-direction: column;
	}
}

@media screen and (max-width: 500px) {
	main {
		margin-left: 10px;
		margin-right: 10px;
	}

	header {
		margin-left: 10px;
		margin-right: 10px;
	}
}
</style>
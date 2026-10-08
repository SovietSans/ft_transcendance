<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'

import { ref } from 'vue'

const userList = ref([])

function add_user()
{
	userList.value.push("hello")
	userList.value.push("wazzaaaa")
	userList.value.push("zeuby")
	userList.value.push("mibombo")
}

const friendList = ref([])

function add_friend()
{
	friendList.value.push("hello")
	friendList.value.push("wazzaaaa")
	friendList.value.push("zeuby")
	friendList.value.push("mibombo")
	friendList.value.push("hello2")
	friendList.value.push("wazzaaaa2")
	friendList.value.push("zeuby2")
	friendList.value.push("mibombo2")
	friendList.value.push("hello3")
	friendList.value.push("wazzaaaa3")
	friendList.value.push("zeuby3")
	friendList.value.push("mibombo3")
}

const invitationList = ref([])

function add_invit()
{
	invitationList.value.push(["hello", true])
	invitationList.value.push(["wazzaaaa", false])
	invitationList.value.push(["zeuby", false])
	invitationList.value.push(["mibombo", true])
	invitationList.value.push(["picaso", false])
}

</script>

<template>
	<Side_nav/>
	
	<header>
		<Username/>
		<h1>Friends</h1>
		<p>search, find and chat with your friends</p>

		<button @click="add_user">add user</button>
		<button @click="add_friend">add friends</button>
		<button @click="add_invit">add invit</button>
	</header>

	<main>
		<div class="container">
			<div class="container_friend_list">
				<h2>Friends list</h2>

				<div class="lim">
					<div class="friend_list"
						 v-for="friend in friendList"
						 :key="friend">
							<p>{{ friend }}</p>
					</div>
				</div>
			</div>
		
			<div class="add_friend">
				<h2>Search friends</h2>
				<input type="text"
					   v-model="username"
					   id="search-friends"
					   placeholder="Enter your new friends username here">

				<div class="lim">
					<div class="username_list"
						 v-for="user in userList"
						 :key="user">
							<p>{{ user }}</p>
							<button>add friend</button>
					</div>
				</div>
			</div>
	
			<div class="invitation">
				<h2>Invitation and friend request</h2>

				<div class="lim">
					<div class="invitation_list"
						 v-for="invitation in invitationList">
							<p>{{ invitation[0] }} {{ invitation[1] ? 'want to be your friend' : 'invites you to play' }}</p>
							<div class="buttons">
								<button class="ok">{{ invitation[1] ? 'accept' : 'join' }}</button>
								<button class="not_ok">refuse</button>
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
	margin-left: 125px;
	margin-top: 50px;
	margin-right: 10px;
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

	padding: 10px 10px 10px;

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

input {
	padding: 10px;
	margin-bottom: 10px;


	border: 1px solid black;
	background-color: #a5a5a5;
	border-radius: 6px;

	font-size: 14px;
}

div.username_list {
	background-color: #202020;

	width: 100% - 10px;

	padding: 10px 10px 10px;

	border-radius: 6px;

	position: relative;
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

	padding: 10px 10px 10px;

	border-radius: 6px;	

	position: relative;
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
	background-color: rgb(1, 120, 1);
}

div.buttons button.ok:hover {
	background-color: rgb(8, 170, 8);
	transition: 0.2s;
}

div.buttons button.not_ok {
	background-color: rgb(170, 1, 1);
}

div.buttons button.not_ok:hover {
	background-color: rgb(255, 0, 0);
	transition: 0.2s;
}
</style>
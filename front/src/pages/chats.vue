<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'

import { ref } from 'vue'

const friendList = ref([])
const select = ref(null)

friendList.value.push("friend 1")
friendList.value.push("friend 2")
friendList.value.push("friend 3")
friendList.value.push("friend 4")
friendList.value.push("friend 5")
</script>

<template>
	<Side_nav/>
	<Username/>

	<header>
		<h1>Chats</h1>
		<p>chat, invite or block your friends</p>
	</header>

	<main>
		<div class="friend_list">
			<div class="friend"
				 v-for="friend in friendList"
				 :key="friend"
				 :class="{ selected: select === friend }"
				 @click="select = friend">
					<p>{{ friend }}</p>
			</div>
		</div>

		<div class="chat">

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

	display: grid;
	grid-template-columns: 1fr 3fr;
	gap: 20px;

	height: 700px;
}



div.friend_list {
	padding: 10px;

	color: white;
	background-color: #383838;

	border-radius: 6px;

	display: flex;
	flex-direction: column;
	gap: 10px;

	grid-column: 1;
}

div.friend {
	background-color: #202020;

	padding: 10px 10px 10px;

	border-radius: 6px;
}

div.friend:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.friend.selected {
	background-color: white;
	color: black;
}

div.chat {
	padding: 10px;

	color: white;
	background-color: #383838;

	border-radius: 6px;

	grid-column: 2;
}
</style>
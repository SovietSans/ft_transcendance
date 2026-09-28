<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'

</script>

<template>
	<Side_nav/>
	
	<header>
		<Username/>
		<h1>Friends</h1>
		<p>search, find and chat with your friends</p>
	</header>

	<main>
		<div class="container">
			<div class="friend_list">
				<h2>Friends list</h2>
				<p>put friends list here</p>
			</div>
		
			<div class="add_friend">
				<h2>Search friends</h2>
				<search>
					enter friend pseudo
				</search>
				<p>put players list here depending on research</p>
			</div>
	
			<div class="invitation">
				<h2>Invitation and friend request</h2>
				<p>put invitation and friend request here</p>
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

header p {
	margin: 0;
}

main {
	display: flex;
    gap: 20px;
}

h2 {
	font-size: 25px;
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

	width: 100%;
	height: 660px;
}

div.friend_list {
	padding-top: 1px;
	padding-left: 25px;

	color: white;
	background-color: #383838;

	grid-column: 1;
  	grid-row: 1 / 3;

	border-radius: 6px;
}

div.add_friend {
	padding-top: 1px;
	padding-left: 25px;

	color: white;
	background-color: #383838;

	grid-column: 2;
	grid-row: 1;

	border-radius: 6px;
}

div.invitation {
	padding-top: 1px;
	padding-left: 25px;

	color: white;
	background-color: #383838;

	grid-column: 2;
	grid-row: 2;

	border-radius: 6px;
}
</style>
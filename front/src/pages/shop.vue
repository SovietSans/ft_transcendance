<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'

import { ref } from 'vue'

const	items = ref([])

function add_item()
{
	items.value.push({})
}

</script>

<template>
	<Side_nav/>
	
	<header>
		<Username/>
		<h1>Shop</h1>
		<p>make your world as beautiful as you want (for a price)</p>
	</header>

	<main>
		<button @click="add_item">add item</button>
		<div class="container">
			<div class="items"
				 v-for="item in items"
				 :key="item"
			></div>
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
	margin-left: 125px;
	margin-top: 50px;
	margin-right: 30px;
}

div.container {
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
	gap: 10px;

	padding: 10px;

	background-color: #383838;

	width: 100%;

	border-radius: 6px;
}

div.items {
	background-color: #202020;

	width: 100%;
	height: 200px;

	border-radius: 6px;
}
</style>
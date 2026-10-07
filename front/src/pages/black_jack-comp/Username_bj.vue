<script setup>
</script>

<template>
	<div class="profile">
		<router-link to="/profile">name here</router-link>
		<p>wallet</p>
	</div>
</template>

<style scoped>
div.profile {
	text-align: right;

	position: absolute;
	right: 130px;
}

div.profile a {
	margin: 0;
	font-size: 20px;
	text-decoration: none;

	color: white;
}

div.profile p {
	margin: 0;

	color: white;
}
</style>
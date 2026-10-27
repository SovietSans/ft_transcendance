<script setup>
</script>

<template>
	<div class="profile">
		<div>
			<router-link to="/profile">name here</router-link>
			<p>wallet</p>
		</div>
		<div class="pp"></div>
	</div>
</template>

<style scoped>
div.profile {
	text-align: right;

	position: absolute;
	right: 123px;

	display: flex;
	gap: 10px;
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

div.pp {
	background-image: url("../../images/profile_picture.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	width: 50px;
	height: 50px;

    border-radius: 50%;
}
</style>
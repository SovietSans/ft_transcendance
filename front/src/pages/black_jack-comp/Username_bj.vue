<script setup>
</script>

<template>
	<div class="profile">
		<router-link to="/profile">
			<div>
				<h2>name here</h2>
				<p>wallet</p>
			</div>
			<div class="pp"></div>
		</router-link>
	</div>
</template>

<style scoped>
div.profile {
	text-align: right;

	position: fixed;
	right: 123px;
	top: 8px;
}

a {
	text-decoration: none;
	color: white;

	display: flex;
	gap: 10px;
}

div.profile h2 {
	margin: 0;
	font-size: 20px;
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

@media screen and (max-width: 800px) {
	div.profile {
		right: 48px;
	}
}
</style>
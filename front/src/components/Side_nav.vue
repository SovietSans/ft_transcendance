<script setup>
</script>

<template>
	<nav>
        <li><a href="">Acceuil</a></li>
        <li><a href="">button 1</a></li>
        <li><a href="">button 2</a></li>
        <li><a href="">button 3</a></li>
        <li><a href="">button 4</a></li>
    </nav>
</template>

<style scoped>
	nav {
		position: fixed;
		top: 0;
		left: 0;
		width: 115px;
		height: 100%;
		background-color: #383838;
		color: white;
		list-style: none;
	}

	nav a {
		color: white;
		text-decoration: none;
		background-color: #202020;
		padding: 10px;
		padding-top: 20px;
		padding-bottom: 20px;
	}

	nav li {
		margin-top: 60px;
		margin-left: 20px;
	}
</style>
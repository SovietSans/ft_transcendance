<script setup>
	// const gamesButton = document.getElementById("games-button");
	// const gamesMenu = document.querySelector(".games-menu");

	// gamesButton.addEventListener("click", function(event) {
	// 	event.preventDefault();
	// 	gamesMenu.classList.toggle("open");
	// });
</script>

<template>
	<nav>
		<ul>
			<li class="side-nav"><a href="">home</a></li>

			<li class="games-menu">
				<a href="#" id="games-button">games</a>

				<ul class="game-list">
					<li><a href="">Black Jack</a></li>
					<li><a href="">Roulette</a></li>
				</ul>
			</li>

			<li class="side-nav"><a href="">friends</a></li>
			<li class="side-nav"><a href="">discussion</a></li>
			<li class="side-nav"><a href="">Button 5</a></li>
		</ul>
	</nav>
</template>

<style scoped>
nav {
	position: fixed;
	top: 0;
	left: 0;
	
	width: 115px;
	height: 100vh;

	background-color: #383838;
} 

nav ul {
	list-style: none;
	padding: 0; 
	margin: 0;
}

nav li.side-nav {
	margin: 10px;
	margin-top: 20px;
}

nav li.games-menu {
	margin: 10px;
	margin-top: 20px;
}

ul.game-list {
	list-style: none;
    padding: 0;
    margin: 0;

	max-height: 0;
	overflow: hidden;

	transition: max-height 1s ease;
}

#games-button {
    position: relative;
}

#games-button::after {
    content: "";

    position: absolute;
    right: 8px;
    top: 50%;

    width: 0;
    height: 0;

    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    border-left: 7px solid white;

    transform: translateY(-50%);
    transition: transform 0.3s ease;
}

.games-menu:hover #games-button::after {
    transform: translateY(-50%) rotate(90deg);
}

li.games-menu:hover ul.game-list {
	max-height: 200px;
}

ul.game-list a {
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 0.2s ease, transform 0.5s ease;
}

li.games-menu:hover ul.game-list a {
    opacity: 1;
    transform: translateY(0);
}

nav a {
	display: block;
	color: white;
	text-decoration: none;
	background-color: #202020;
	padding: 10px;
}

a:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}
</style>
<script setup>
</script>

<template>
	<section class="Black_Jack">
		<router-link to="/black_jack">
			<h3>Black Jack</h3>
			<p>
				The black Jack is a card game where the objective is to have a better score than the croupier,
				you have to be as close as possible to 21 without busting, at the start 2 cards are given to you and the croupier
				if the score doesn't satisfy you, you can draw cards.
			</p>
		</router-link>
	</section>

	<section class="Roulette">
		<router-link to="/roulette">
			<h3>Roulette</h3>
			<p>
				The roulette is a game where a random number is chose between 0 an 36 using a ball and a Roulette,
				and you have multiple bet options like the number it self, odd or even, 1-18 or 19-36, and so on,
				the 0 is lonely and doesn't belongs in any groups.
			</p>
		</router-link>
	</section>
</template>

<style scoped>
	section.Black_Jack {
		background-image:
			linear-gradient(to right, #202020, #20202066),
			url("../../images/Black_Jack.jpg");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		width: 60%;
		height: 250px;
		padding: 10px;
		text-align: center;
	}

	section.Black_Jack:hover {
		background-image:
			linear-gradient(to right, #202020, #202020aa),
			url("../../images/Black_Jack.jpg");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		transition: 0.5 all;
	}

	section.Black_Jack a {
		color: white;
		text-decoration: none;
	}

	section.Black_Jack h3 {
		font-size: 30px;
		transform: translateY(75px);
	}

	section.Black_Jack:hover h3 {
		transform: translateY(-1px);
		transition: 0.5s;
	}

	section.Black_Jack p {
		color: #FFFFFF00;
	}

	section.Black_Jack:hover p{
		color: #FFFFFFFF;
		transition: 0.5s;
	}



	section.Roulette {
		background-image:
			linear-gradient(to right, #202020, #20202066),
			url("../../images/Roulette.jpeg");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		width: 60%;
		height: 250px;
		padding: 10px;
		text-align: center;
	}

	section.Roulette:hover {
		background-image:
			linear-gradient(to right, #202020, #202020aa),
			url("../../images/Roulette.jpeg");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		transition: 0.5 all;
	}

	section.Roulette a {
		color: white;
		text-decoration: none;
	}

	section.Roulette h3 {
		font-size: 30px;
		transform: translateY(75px);
	}

	section.Roulette:hover h3 {
		transform: translateY(-1px);
		transition: 0.5s;
	}

	section.Roulette p {
		color: #FFFFFF00;
	}

	section.Roulette:hover p{
		color: #FFFFFFFF;
		transition: 0.5s;
	}
</style>
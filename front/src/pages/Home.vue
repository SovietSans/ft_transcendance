<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'
import Title from '@/pages/components/Title.vue'

</script>

<template>
    <Side_nav/>
	<Username/>
	<Title/>

	<main>
		<div class="blackjack">
			<div class="image">
				<div class="card1"></div>
				<div class="card2"></div>

				<div class="coin1"></div>
				<div class="coin2"></div>
				<div class="coin3"></div>
			</div>

			<div class="text">
				<h2>Play Blackjack</h2>
				<p>
					play black jack alone, whit your friends or with strangers, 
					make your own server to play or join the one you want.
				</p>
	
				<button>Get started ></button>
			</div>
		</div>
	</main>
</template>

<style scoped>
main {
    margin-left: 155px;
	margin-top: 100px;
    margin-right: 40px;
}

div.blackjack {
	display: flex;
	gap: 30px;
}

div.image {
	position: relative;

	background-color: gray;

	width: 100%;
	height: 220px;
}

div.card1 {
	background-image: url("../images/cards/Hearts/Ace_of_Hearts.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	
	height: 264px; 
	width: 189px;
	
	border-radius: 6px;

	position: absolute;

	rotate: -5deg;

	top: 0px;
	left: 0px;
}

div.card2 {
	background-image: url("../images/cards/Spades/Jack_of_Spades.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 264px;
	width: 189px;

	border-radius: 6px;

	position: absolute;

	rotate: 10deg;
	
	top: 5px;
	left: 25px;
}

div.coin1 {
	background-image: url("../images/coins/Coins_of_5.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	background-color: transparent;

	width: 85px;
	max-width: 85px;
	aspect-ratio: 1 / 1;

	border-radius: 50%;

	position: absolute;

	top: 230px;
	left: 100px;
}

div.coin2 {
	background-image: url("../images/coins/Coins_of_10.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	background-color: transparent;

	width: 90px;
	max-width: 90px;
	aspect-ratio: 1 / 1;

	border-radius: 50%;

	position: absolute;

	top: 230px;
	left: 170px;
}

div.coin3 {
	background-image: url("../images/coins/Coins_of_100.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	background-color: transparent;

	width: 100px;
	max-width: 100px;
	aspect-ratio: 1 / 1;

	border-radius: 50%;

	position: absolute;

	top: 160px;
	left: 125px;
}

div.text {
	text-align: center;

	color: white;

	background-color: gray;
	padding: 30px;

	width: 100%;
}

div.text h2 {
	font-size: 25px;
	margin-bottom: 0;
}
</style>
<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'
import Header from '@/pages/black_jack-comp/Header_bj.vue'

import { ref, nextTick } from 'vue'

const drawPile = ref(null)
const Draw = ref(null)
const isAnimating = ref(false)

const dealerCards = ref([])

async function Dealer_Draw() {
	if (isAnimating.value) return

	isAnimating.value = true
	dealerCards.value.push({})

	await nextTick()

	const pile = drawPile.value.getBoundingClientRect()
	const pileCenterX = pile.left + pile.width / 2
	const pileCenterY = pile.top + pile.height / 2

	const container = document.querySelector('.dealer-cards').getBoundingClientRect()

	const targetCenterX = container.right - 31.5
	const targetCenterY = container.top + 44
	
	const x = targetCenterX - pileCenterX
	const y = targetCenterY - pileCenterY
	
	Draw.value.style.opacity = '1'
	
	Draw.value.animate
	(
		[
			{
				transform: 'translate(0, 0) rotate(210deg)'
			},
			{
				transform: `translate(${x}px, ${y}px)`
			}
		],
		{
			duration: 800,
			easing: 'ease-out',
			fill: 'forwards'
		}
	).finished.then(() =>
	{
		dealerCards.value[dealerCards.value.length - 1].visible = true

		Draw.value.style.opacity = '0'
		Draw.value.style.transform = 'translate(0, 0)'
		
		isAnimating.value = false
	})
}

const player1Cards = ref([])

async function Player_Draw() {
	if (isAnimating.value) return

	isAnimating.value = true
	player1Cards.value.push({})

	await nextTick()

	const pile = drawPile.value.getBoundingClientRect()
	const pileCenterX = pile.left + pile.width / 2
	const pileCenterY = pile.top + pile.height / 2

	const container = document.querySelector('.player1-cards').getBoundingClientRect()

	const targetCenterX = container.left + container.width / 2 + (player1Cards.value.length - 1) * 5
	const targetCenterY = container.top + 44 + (player1Cards.value.length - 1) * 15
	
	const x = targetCenterX - pileCenterX
	const y = targetCenterY - pileCenterY
	
	Draw.value.style.opacity = '1'
	
	Draw.value.animate
	(
		[
			{
				transform: 'translate(0, 0) rotate(210deg)'
			},
			{
				transform: `translate(${x}px, ${y}px)`
			}
		],
		{
			duration: 800,
			easing: 'ease-out',
			fill: 'forwards'
		}
	).finished.then(() =>
	{
		player1Cards.value[player1Cards.value.length - 1].visible = true

		Draw.value.style.opacity = '0'
		Draw.value.style.transform = 'translate(0, 0)'
		
		isAnimating.value = false
	})
}
</script>

<template>
	<Side_nav/>
	<Side_nav_game/>
	<Header/>

	<div class="board">
		<button @click="Dealer_Draw">dealer</button>
		<button @click="Player_Draw">player1</button>

		<div class="dealer">
			<h3>Dealer</h3>
			<TransitionGroup class="dealer-cards" tag="div" name="dealer-cards-anim">
				<div
					v-for="(card, index) in dealerCards"
					:key="index"
					class="dealer-card-list"
					:class="{ 'card-hidden': !card.visible }"
				></div>
			</TransitionGroup>
		</div>

		<div class="player1">
			<h3>Player 1</h3>
			<TransitionGroup class="player1-cards" tag="div" name="player1-cards-anim">
				<div
					v-for="(card, index) in player1Cards"
					:key="index"
					class="player1-card-list"
					:class="{ 'card-hidden': !card.visible }"
					:style="{ left: `calc(50% - 31.5px + ${(index - (player1Cards.length - 1) / 2) * 10}px)`, top: `${index * 15}px`}"
				></div>
			</TransitionGroup>
			<div class="player1-bet"></div>
		</div>

		<div ref="drawPile" class="draw_pile"></div>
		<div ref="Draw" class="draw"></div>
		
		<div class="bet">
			<button>1</button>
			<button>2</button>
			<button>5</button>
			<button>10</button>
			<button>20</button>
			<button>50</button>
			<button>100</button>
		</div>
	</div>
	<div class="play">
		<button>Double</button>
		<button>Hit</button>
		<button>Stay</button>
		<button>Split</button>
	</div>
</template>

<style scoped>
div.board {
	background-color: blue;

	margin-left: 115px;
	margin-right: 115px;

	height: 610px;

    border-radius: 6px;

	position: relative;
}

h3 {
	color: white;
	text-align: center;
	margin: 0 0 15px 0;
}






div.dealer {
	position: absolute;

	font-size: 20px;

	top: 20px;
	left: 50%;
	transform: translate(-50%, 0);
}


div.dealer-cards {
	display: flex;
	justify-content: center;
	gap: 10px;
}

div.dealer div.dealer-card-list {
	background-image: url("../images/cards/Clubs/Ace_of_Clubs.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 88px; /* 63 x 5 */
	width: 63px; /* 88 x 5 */

    border-radius: 6px;

	padding: 0;
}

div.dealer div.card-hidden {
	visibility: hidden;
}

div.dealer-cards-anim-move {
    transition: transform 0.6s ease-out;
}






div.player1 {
	position: absolute;

	font-size: 20px;

	top: 240px;
	left: 50%;
	transform: translate(-50%, 0);

	height: 270px;
}

div.player1-cards {
	position: relative;
}

div.player1 div.player1-card-list {
	position: absolute;

	background-image: url("../images/cards/Spades/Queen_of_Spades.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 88px;
	width: 63px;

    border-radius: 6px;
}

div.player1 div.card-hidden {
	visibility: hidden;
}

div.player1-cards-anim-move {
    transition: transform 0.6s ease-out;
}

div.player1 div.player1-bet {
	position: absolute;

	bottom: 0;
	left: 50%;
	transform: translate(-50%, 0);

	width: 85px;
	height: 65px;

	border-radius: 6px;

	border-style: solid;
	border-width: 3px;
	border-color: white;
}






div.draw_pile {
	background-image: url("../images/cards/Card_Back.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 88px;
	width: 63px;

    border-radius: 6px;

	position: absolute;
	top: 30px;
	right: 30px;

	transform: rotate(30deg);
}

div.draw {
	background-image: url("../images/cards/Card_Back.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 88px;
	width: 63px;

    border-radius: 6px;

	position: absolute;
	top: 30px;
	right: 30px;

	opacity: 0;
	pointer-events: none;
	z-index: 10;
}



div.bet {
	position: absolute;
	display: flex;
	justify-content: center;
	gap: 20px;

	top: 520px;
	left: 50%;
	transform: translate(-50%, 0);
}

div.bet button {
	width: 80px;
	max-width: 80px;
	aspect-ratio: 1 / 1;

	color: white;
	background-color: #383838;

	text-align: center;
	font-family: inherit;
	font-size: 20px;

	cursor: pointer;
	border: none;
	border-radius: 50%;
}

div.bet button:hover {
	background-color: #4e4e4e;
	transition: 0.2s;
}






div.play {
	margin-left: 135px;
	margin-top: 10px;
	margin-right: 135px;
	display: flex;
    gap: 20px;
}

div.play button {
	display: block;

	color: white;
	background-color: #383838;
	
	padding: 30px;
    width: 100%;
	
	text-decoration: none;
	text-align: center;
	
	font-family: inherit;
	font-size: 25px;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.play button:hover {
	background-color: #4e4e4e;
	transition: 0.2s;
}
</style>
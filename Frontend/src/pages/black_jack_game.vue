<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'

import { ref, nextTick } from 'vue'

const drawPile = ref(null)
const Draw = ref(null)

const dealerCards = ref([])

const isAnimating = ref(false)
async function animation() {
	if (isAnimating.value) return

	isAnimating.value = true
	dealerCards.value.push({})

	await nextTick()

	const pile = drawPile.value.getBoundingClientRect()
	const pileCenterX = pile.left + pile.width / 2
	const pileCenterY = pile.top + pile.height / 2

	const container = document.querySelector('.dealer-cards').getBoundingClientRect()

	const targetCenterX = container.right - 30
	const targetCenterY = container.top + 39
	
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
</script>

<template>
	<Side_nav/>
	<Side_nav_game/>

	<header>
		<h1>Black Jack</h1>
		<p>the goal is to beat the dealer, by getting as close as possible to 21 without busting.</p>
	</header>

	<div class="board">
		<button @click="animation">start</button>

		<div class="dealer">
			<h3>dealer</h3>
			<TransitionGroup class="dealer-cards" tag="div" name="dealer-cards-anim">
				<div
					v-for="(card, index) in dealerCards"
					:key="index"
					class="dealer-card-list"
					:class="{ 'card-hidden': !card.visible }"
				></div>
			</TransitionGroup>
		</div>

		<div ref="drawPile" class="draw_pile"></div>
		<div ref="Draw" class="draw"></div>

	</div>
	<div class="play">
		<button>Double</button>
		<button>Hit</button>
		<button>Stay</button>
		<button>Split</button>
	</div>

	<div class="bet">
		<button>1</button>
		<button>2</button>
		<button>5</button>
		<button>10</button>
		<button>20</button>
		<button>50</button>
		<button>100</button>
	</div>

</template>

<style scoped>
header {
	text-align: center;
	margin-left: 115px;
	margin-right: 115px;
	margin-bottom: 30px;
	color: white;
}

header h1 {
	margin: 20px 0 0 0;
	font-size: 100px;
	padding-left: 20px;
	padding-right: 20px;
}

header p {
	margin: 0;
}






div.board {
	background-color: blue;

	margin-left: 115px;
	margin-right: 115px;

	height: 520px;

    border-radius: 6px;

	position: relative;
}

div.dealer {
	position: absolute;

	font-size: 20px;

	top: 20px;
	left: 50%;
	transform: translate(-50%, 0);
}

h3 {
	color: white;
	text-align: center;
	margin: 0 0 15px 0;
}

div.dealer-cards {
	display: flex;
	gap: 10px;
}

div.dealer div.dealer-card-list {
	background-image: url("../images/cards/Ace_of_Clubs.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 78px; /* 13*6 */
	width: 60px; /* 10*6 */

    border-radius: 6px;
}

div.dealer div.card-hidden {
	visibility: hidden;
}

div.dealer-cards-anim-move {
    transition: transform 0.6s ease-out;
}



div.draw_pile {
	background-image: url("../images/cards/back_card.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 78px; /* 13*6 */
	width: 60px; /* 10*6 */

    border-radius: 6px;

	position: absolute;
	top: 30px;
	right: 30px;

	transform: rotate(30deg);
}

div.draw {
	background-image: url("../images/cards/back_card.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 78px; /* 13*6 */
	width: 60px; /* 10*6 */

    border-radius: 6px;

	position: absolute;
	top: 30px;
	right: 30px;

	opacity: 0;
	pointer-events: none;
	z-index: 10;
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



div.bet {
	margin-left: 135px;
	margin-right: 135px;
	margin-top: 10px;

	display: flex;
	justify-content: center;
	gap: 20px;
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
</style>
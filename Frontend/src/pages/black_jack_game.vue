<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'

import { ref } from 'vue'

const card1 = ref(null)
const drawPile = ref(null)
const dealerDraw1 = ref(null)

function animation() {
	const pile = drawPile.value
	const target = card1.value
	const card = dealerDraw1.value

	if (!pile || !target || !card) return

	const pileRect = pile.getBoundingClientRect()
	const targetRect = target.getBoundingClientRect()

	const startX = pileRect.left
	const startY = pileRect.top

	const endX = targetRect.left
	const endY = targetRect.top

	card.style.left = `${startX}px`
	card.style.top = `${startY}px`

	card.getBoundingClientRect()

	const deltaX = endX - startX
	const deltaY = endY - startY

	requestAnimationFrame(() => {
		card.style.transform = `translate(${deltaX}px, ${deltaY}px)`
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
			<div class="dealer-cards">
				<div ref="card1" class="card1"></div>
				<div ref="card2" class="card2"></div>
			</div>
		</div>

		<div ref="drawPile" class="draw_pile"></div>

		<div ref="dealerDraw1" class="dealer-draw1"></div>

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

div.dealer h3 {
	color: white;
	text-align: center;
	margin: 0 0 15px 0;
}

div.dealer-cards {
	display: flex;
	gap: 10px;
}

div.dealer div.card1,
div.dealer div.card2 {
	background-image: url("../images/cards/Ace_of_Clubs.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 78px; /* 13*6 */
	width: 60px; /* 10*6 */

    border-radius: 6px;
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

div.dealer-draw1 {
	background-image: url("../images/cards/back_card.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	width: 60px;
	height: 78px;
	
	border-radius: 6px;
	
	position: fixed;
	top: 0;
	left: 0;

	transform: rotate(30deg);

	transition: transform 1s ease;

	pointer-events: none;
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
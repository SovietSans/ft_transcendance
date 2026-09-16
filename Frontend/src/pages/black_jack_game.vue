<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'

</script>

<template>
	<Side_nav/>
	<Side_nav_game/>

	<header>
		<h1>Black Jack</h1>
		<p>the goal is to beat the dealer, by getting as close as possible to 21 without busting.</p>
	</header>

	<div class="board">
		<div class="draw_pile">
		</div>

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
}

div.draw_pile {
	background-image: url("../images/cards/Ace_of_Clubs.png");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	 height: 143px; /* 13*11 */
	width: 110px; /* 10*11 */

    border-radius: 6px;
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
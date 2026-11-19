<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'

import { ref, nextTick } from 'vue'
// ------------ player games control (leave, invite, ...) ------------
const showInvite = ref(false)

const friendList = ref ([])

friendList.value.push("friend 1")
friendList.value.push("friend 2")

const mode = ref('host')



// ------------ player control (when he play) ------------
const betTime = ref(true) // during time to bet, activate coins, clear and ready button
const ready = ref(false)
const playTime = ref(false) // during the user playing time, activate double, hit, stay and split button (depending on the opportunity)

function switch_betTime()
{
	if (betTime.value === false)
		betTime.value = true
	else
		betTime.value = false
}

function switch_playTime()
{
	if (playTime.value === false)
		playTime.value = true
	else
		playTime.value = false
}

const playerbet = ref(0)
const player1Coins = ref([])

async function AddtoBet(value, event)
{
	if (ready.value)
		return
	playerbet.value += value;

	const image = getComputedStyle(event.currentTarget).backgroundImage

	if (!player1Coins.value.some(coin => coin.value === value))
	{
		player1Coins.value.push
		({
			value: value,
			image: image
		})
	}
}

function Reset()
{
	playerbet.value = 0
	player1Coins.value = []

	ready.value = false
}



function getCoinPosition(index)
{
    const radius = 23

    if (index === 0)
    {
        return { left: '0px', top: '10px' }
    }

    const angle = 22.5 + (index - 1) * 60

    const radians = angle * Math.PI / 180

    const x = Math.sin(radians) * radius
    const y = -Math.cos(radians) * radius

    return {
        left: `${x}px`,
        top: `${y + 10}px`
    }
}



// ------------ animation/cards fuctions ------------
const cardValues = {
	'AC': 'Ace',
	'KI': 'King',
	'QU': 'Queen',
	'JA': 'Jack',
	'02': '2',
	'03': '3',
	'04': '4',
	'05': '5',
	'06': '6',
	'07': '7',
	'08': '8',
	'09': '9',
	'10': '10'
}

const cardSuits = {
	'H': 'Hearts',
	'D': 'Diamonds',
	'S': 'Spades',
	'C': 'Clubs'
}

const drawPile = ref(null)
const Draw = ref(null)
const isAnimating = ref(false)

const dealerCards = ref([])

async function Dealer_Draw(card) {
	if (isAnimating.value) return

	isAnimating.value = true

	const value = `${card[0]}${card[1]}`
	const suit = card[2]

	dealerCards.value.push
	({
		image: `url(http://localhost:5173/src/images/cards/${cardSuits[suit]}/${cardValues[value]}_of_${cardSuits[suit]}.png)`
	})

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



const player1Hands = ref([])
const playing_index = ref(0)

function draw_card(card, index)
{
	const value = `${card[0]}${card[1]}`
	const suit = card[2]

	player1Hands.value[index].push
	({
		image: `url(http://localhost:5173/src/images/cards/${cardSuits[suit]}/${cardValues[value]}_of_${cardSuits[suit]}.png)`
	})
}

async function playerTurn()
{
	player1Hands.value.push([])

	draw_card('ACC', 0)
	await nextTick()
	await Player_Draw(0)

	draw_card('10H', 0)
	await nextTick()
	await Player_Draw(0)
}

async function Split()
{
	if (player1Hands.value[playing_index.value].length != 2)
		return

	const tmp = player1Hands.value[playing_index.value].pop()
	await nextTick()

	player1Hands.value.push([])
	player1Hands.value[player1Hands.value.length - 1].push(tmp)

	draw_card('05H', playing_index.value)
	await nextTick()
	await Player_Draw(playing_index.value)

	draw_card('QUS', player1Hands.value.length - 1)
	await nextTick()
	await Player_Draw(player1Hands.value.length - 1)
}

async function hit()
{
	if (!playable())
		return
	draw_card('03D', playing_index.value)
	await nextTick()
	await Player_Draw(playing_index.value)
}

function stay()
{
	playing_index.value += 1
}

async function Player_Draw(index) {
	if (isAnimating.value) return
	isAnimating.value = true

	const pile = drawPile.value.getBoundingClientRect()
	const pileCenterX = pile.left + pile.width / 2
	const pileCenterY = pile.top + pile.height / 2

	const container = document.querySelector(`.player1-hand-${index}`).getBoundingClientRect()

	const targetCenterX = container.left + container.width / 2 + (player1Hands.value[index].length - 1) * 5
	const targetCenterY = container.top + 44 + (player1Hands.value[index].length - 1) * 15
	
	const x = targetCenterX - pileCenterX
	const y = targetCenterY - pileCenterY
	
	Draw.value.style.opacity = '1'
	
	await Draw.value.animate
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
		player1Hands.value[index][player1Hands.value[index].length - 1].visible = true

		Draw.value.style.opacity = '0'
		Draw.value.style.transform = 'translate(0, 0)'
		
		isAnimating.value = false
	})
}



function playable()
{
	if (playTime.value && !isAnimating.value)
		return (true)
	else
		return (false)
}

function doublePlayable()
{
	if (playable()) // WARNING: add the money check !	
		return (true)
	else
		return (false)
}

function splitPlayable()
{
	if (playable()) // WARNING: add the money and cards check !
		return (true)
	else
		return (false)
}



const player2Hands = ref([])
const player2bet = ref(115)
const player2Coins = ref([])

async function Player2_Draw(index) {
	if (isAnimating.value) return
	isAnimating.value = true

	const pile = drawPile.value.getBoundingClientRect()
	const pileCenterX = pile.left + pile.width / 2
	const pileCenterY = pile.top + pile.height / 2

	const container = document.querySelector(`.player2-hand-${index}`).getBoundingClientRect()

	const targetCenterX = container.left + container.width / 2 + (player2Hands.value[index].length - 1) * 5
	const targetCenterY = container.top + 44 + (player2Hands.value[index].length - 1) * 15
	
	const x = targetCenterX - pileCenterX
	const y = targetCenterY - pileCenterY
	
	Draw.value.style.opacity = '1'
	
	await Draw.value.animate
	(
		[
			{
				transform: 'translate(0, 0) rotate(210deg)'
			},
			{
				transform: `translate(${x}px, ${y}px) rotate(30deg)`
			}
		],
		{
			duration: 800,
			easing: 'ease-out',
			fill: 'forwards'
		}
	).finished.then(() =>
	{
		player2Hands.value[index][player2Hands.value[index].length - 1].visible = true

		Draw.value.style.opacity = '0'
		Draw.value.style.transform = 'translate(0, 0)'
		
		isAnimating.value = false
	})
}

async function player2()
{
	player2Hands.value.push([])
	await nextTick()

	player2Hands.value[0].push({image: `url(http://localhost:5173/src/images/cards/Hearts/10_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(0)

	player2Hands.value[0].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(0)



	player2Hands.value.push([])
	await nextTick()

	player2Hands.value[1].push({image: `url(http://localhost:5173/src/images/cards/Hearts/10_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(1)

	player2Hands.value[1].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(1)

	player2Hands.value[1].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(1)

	player2Hands.value[1].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(1)

	player2Hands.value[1].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(1)

	player2Hands.value[1].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(1)



	player2Hands.value.push([])
	await nextTick()

	player2Hands.value[2].push({image: `url(http://localhost:5173/src/images/cards/Hearts/10_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(2)

	player2Hands.value[2].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(2)



	player2Hands.value.push([])
	await nextTick()

	player2Hands.value[3].push({image: `url(http://localhost:5173/src/images/cards/Hearts/10_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(3)

	player2Hands.value[3].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(3)

	player2Hands.value[3].push({image: `url(http://localhost:5173/src/images/cards/Hearts/10_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(3)

	player2Hands.value[3].push({image: `url(http://localhost:5173/src/images/cards/Hearts/Ace_of_Hearts.png)`})
	await nextTick()
	await Player2_Draw(3)



	player2Coins.value.push
	({
		value: 5,
		image: 'url(http://localhost:5173/src/images/coins/Coins_of_5.png)'
	})

	player2Coins.value.push
	({
		value: 10,
		image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'
	})

	player2Coins.value.push
	({
		value: 100,
		image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'
	})
}

function getCoinPositionPlayer2(index)
{
    const radius = 14

    if (index === 0)
    {
        return { left: '0px', top: '10px' }
    }

    const angle = 22.5 + (index - 1) * 60

    const radians = angle * Math.PI / 180

    const x = Math.sin(radians) * radius
    const y = -Math.cos(radians) * radius

    return {
        left: `${x}px`,
        top: `${y + 10}px`
    }
}
</script>






<template>
	<Side_nav/>
	<Side_nav_game/>

	<div class="auth">
		<button v-if="mode === 'spectator'" class="confirm" @click="mode = 'guest'">play</button>
		<button v-if="mode === 'guest' || mode === 'host'" class="close" @click="mode = 'spectator'">spectate</button>
		<button class="confirm" @click="showInvite = true">invite</button>
		<button class="close">leave</button>
		<button v-if="mode === 'host'" class="delete">close game</button>
	</div>

	<div v-if="showInvite" class="overlay">
		<div class="popup">
			<button @click="showInvite = false">close</button>
			<h2>Invite your friends</h2>
	
			<div class="friends_list">
				<div class="friend"
					v-for="friend in friendList"
					:key="friend">
						<p>{{ friend }}</p>
						<button>invite</button>
				</div>
			</div>
		</div>
	</div>

	<div class="board">
		<button @click="Dealer_Draw('JAS')">dealer</button>
		<button @click="playerTurn">player turn</button>
		<button @click="switch_betTime">switch betTime</button>
		<button @click="switch_playTime">switch playTime</button>
		<button @click="player2">full p2</button>

		<div class="dealer">
			<h3>Dealer</h3>
			<TransitionGroup class="dealer-cards" tag="div" name="dealer-cards-anim">
				<div
					v-for="(card, index) in dealerCards"
					:key="index"
					class="dealer-card-list"
					:class="{ 'card-hidden': !card.visible }"
					:style="{backgroundImage: card.image}"
				></div>
			</TransitionGroup>
		</div>



		<TransitionGroup
			tag="div" class="player1"
			name="player1-anim"
			:class="{ 'lowered': !betTime }">
			<div class="profile">
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>name here</h2>
						<p>wallet</p>
					</div>
				</router-link>
			</div>

			<div class="player1-cards">
				<TransitionGroup
					tag="div" name="player1-cards-anim"
					v-for="(hand, handIndex) in player1Hands"
					:key="hand"
					class="player1-hand"
					:class="`player1-hand-${handIndex}`">
					<div
						v-for="(card, index) in hand"
						:key="index"
						class="player1-card-list"
						:class="{ 'card-hidden': !card.visible }"
						:style="{ left: `calc(50% - 31.5px + ${(index - (hand.length - 1) / 2) * 10}px)`, top: `${index * 18}px`, backgroundImage: card.image}"
					></div>
				</TransitionGroup>
			</div>

			<div class="player1-bet">
				<p>{{ playerbet }}</p>

				<div class="player1-coins">
					<div
						v-for="(coin, index) in player1Coins"
						:key="index"
						class="player1-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPosition(index) }"
					></div>
				</div>
			</div>
		</TransitionGroup>



		<div class="player2">
			<div class="profile"> <!-- change with the player2 profile-->
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>player 2</h2>
						<p>wallet 2</p>
					</div>
				</router-link>
			</div>

			<div class="player2-cards">
				<TransitionGroup
					tag="div" name="player2-cards-anim"
					v-for="(hand, handIndex) in player2Hands"
					:key="hand"
					class="player2-hand"
					:class="`player2-hand-${handIndex}`">
					<div
						v-for="(card, index) in hand"
						:key="index"
						class="player2-card-list"
						:style="{ left: `calc(50% - 23px + ${(index - (hand.length - 1) / 2) * 7}px)`, top: `${index * 14}px`, backgroundImage: card.image}"
					></div>
				</TransitionGroup>
			</div>

			<div class="player2-bet">
				<p>{{ player2bet }}</p>

				<div class="player2-coins">
					<div
						v-for="(coin, index) in player2Coins"
						:key="index"
						class="player2-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPositionPlayer2(index) }"
					></div>
				</div>
			</div>
		</div>



		<div ref="drawPile" class="draw_pile"></div>
		<div ref="Draw" class="draw"></div>
		
		<div v-if="betTime" class="bet">
			<button class="value1" @click="AddtoBet(1, $event)"></button>
			<button class="value2" @click="AddtoBet(2, $event)"></button>
			<button class="value5" @click="AddtoBet(5, $event)"></button>
			<button class="value10" @click="AddtoBet(10, $event)"></button>
			<button class="value20" @click="AddtoBet(20, $event)"></button>
			<button class="value50" @click="AddtoBet(50, $event)"></button>
			<button class="value100" @click="AddtoBet(100, $event)"></button>
		</div>
	</div>

	<div v-if="betTime" class="play">
		<button class="normal" @click="Reset" >clear bet</button>
		<button class="green" v-if="!ready" @click="ready = true" >Ready</button>
		<button class="red" v-else @click="ready = false" >Uneady</button>
	</div>


	
	<div v-if="!betTime" class="play">
		<button :class="{normal: doublePlayable(), grayish: !doublePlayable()}" >Double</button>
		<button :class="{normal: playable(), grayish: !playable()}" @click="hit" >Hit</button>
		<button :class="{normal: playable(), grayish: !playable()}" @click="stay" >Stay</button>
		<button :class="{normal: splitPlayable(), grayish: !splitPlayable()}" @click="Split" >Split</button>
	</div>
</template>






<style scoped>
div.auth {
	position: absolute;
	right: 10px;
	bottom: 10px;

	width: 95px;

	display: flex;
	flex-direction: column;
    gap: 20px;
}

div.auth button {
	display: block;

    padding: 10px;
	
	text-decoration: none;
	text-align: left;
	
	font-family: inherit;
	font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.auth button.close {
    background-color: #202020;
    color: white;
}

div.auth button.close:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

div.auth button.confirm {
    background-color: white;
    color: black;
}

div.auth button.confirm:hover {
	background-color: #979797;
	transition: 0.2s;
}

div.auth button.delete {
	background-color: rgb(255, 0, 0);
	color: white;
}

div.auth button.delete:hover {
	background-color: rgb(170, 1, 1);
	transition: 0.2s;
}



div.overlay {
	position: fixed;
	
	top: 17px;
	left: 130px;

	z-index: 1000;
}

div.popup {
	padding: 10px;

	width: 550px;
	max-height: 300px;

	background-color: #383838CC;
	color: white;

	position: relative;

    border-radius: 6px;
}

div.popup button {
    position: absolute;

    top: 10px;
    right: 10px;

    background-color: #202020CC;
    color: white;

    border: none;
    cursor: pointer;

    padding: 8px 12px;

    border-radius: 6px;
}

div.popup h2 {
	margin: 0;
	text-align: center;
	margin-bottom: 20px;
	font-size: 25px;
}

div.friends_list {
	display: flex;
	flex-direction: column;
	gap: 10px;

	max-height: 250px;

	overflow-y: auto;

    border-radius: 6px;
}

div.friend {
	background-color: #202020CC;

	width: 100% - 10px;

	padding: 10px 10px 10px;

	border-radius: 6px;

	position: relative;
}

div.friend button {
	position: absolute;
	right: 5px;
	top: 5px;

	padding: 5px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;

	background-color: #FFFFFFCC;
    color: black;
}

div.friend button:hover {
	background-color: #979797;
	transition: 0.2s;
}

div.friend p {
	margin: 0;
}



div.board {
	background-image: url("../images/green_carpet.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	margin-left: 115px;
	margin-right: 115px;

	height: 785px;

    border-radius: 6px;

	position: relative;
}

h3 {
	color: white;
	text-align: center;
	margin: 0 0 15px 0;

	font-size: 20px;
}

p {
	color: white;
}






div.dealer {
	position: absolute;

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

	bottom: 100px;
	left: 50%;
	transform: translate(-50%, 0);

	height: 340px;
}

div.lowered {
	bottom: 20px;
}



div.profile a {
	text-decoration: none;
	color: white;
	justify-content: center;

	display: flex;
	gap: 10px;

	margin-bottom: 10px;
}

div.profile h2 {
	margin: 0;
	font-size: 20px;
}

div.profile p {
	margin: 0;

	color: white;
}

div.profile div.pp {
	background-image: url("../images/profile_picture.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	width: 50px;
	height: 50px;

    border-radius: 50%;
}



div.player1-cards {
	display: flex;
	gap: 10px;

	justify-content: center;
}

div.player1-hand {
	position: relative;

	width: 120px;
}

div.player1 div.player1-card-list {
	position: absolute;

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

div.player1-anim-move {
    transition: transform 0.6s ease-out;
}



div.player1 div.player1-bet {
	position: absolute;

	width: 85px;
	height: 90px;

	left: 0;
	right: 0;
	margin-left: auto;
	margin-right: auto;

	bottom: 0;

	border-radius: 6px;

	border-style: solid;
	border-width: 3px;
	border-color: white;
}

div.player1 div.player1-bet p {
	margin: 0;
	padding: 2px;
}

div.player1 div.player1-coins {
    position: absolute;

    left: 50%;
    top: 50%;
}

div.player1 div.player1-bet-list {
	position: absolute;

	width: 25px;
	max-width: 25px;
	aspect-ratio: 1 / 1;

	cursor: pointer;
	border: none;
	border-radius: 50%;

	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	transform: translate(-50%, -50%);
}



div.player2 {
	position: absolute;

	bottom: 100px;
	left: 100px;

	height: 295px;
	rotate: 30deg;
}

div.player2-cards {
	display: flex;
	gap: 10px;

	justify-content: center;
}

div.player2-hand {
	position: relative;

	width: 80px;
}

div.player2 div.player2-card-list {
	position: absolute;

	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 66px; 
	width: 46px;

    border-radius: 6px;
}

div.player2 div.card-hidden {
	visibility: hidden;
}

div.player2-cards-anim-move {
    transition: transform 0.6s ease-out;
}

div.player2-anim-move {
    transition: transform 0.6s ease-out;
}






div.player2 div.player2-bet {
	position: absolute;

	width: 65px;
	height: 70px;

	left: 0;
	right: 0;
	margin-left: auto;
	margin-right: auto;

	bottom: 0;

	border-radius: 6px;

	border-style: solid;
	border-width: 3px;
	border-color: white;
}

div.player2 div.player2-bet p {
	margin: 0;
	padding: 2px;
}

div.player2 div.player2-coins {
    position: absolute;

    left: 50%;
    top: 50%;
}

div.player2 div.player2-bet-list {
	position: absolute;

	width: 15px;
	max-width: 15px;
	aspect-ratio: 1 / 1;

	cursor: pointer;
	border: none;
	border-radius: 50%;

	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	transform: translate(-50%, -50%);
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
}






div.bet {
	position: absolute;
	display: flex;
	justify-content: center;
	gap: 20px;

	bottom: 10px;
	left: 50%;
	transform: translate(-50%, 0);
}

div.bet button {
	width: 80px;
	max-width: 80px;
	aspect-ratio: 1 / 1;

	cursor: pointer;
	border: none;
	border-radius: 50%;

	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	background-color: transparent;
}

div.put_bet {
	position: fixed;

	aspect-ratio: 1 / 1;
	
	border-radius: 50%;
	
	pointer-events: none;

	opacity: 0;

	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
}






div.bet button.value1 {
	background-image: url("../images/coins/Coins_of_1.png");
}

div.bet button.value2 {
	background-image: url("../images/coins/Coins_of_2.png");
}

div.bet button.value5 {
	background-image: url("../images/coins/Coins_of_5.png");
}

div.bet button.value10 {
	background-image: url("../images/coins/Coins_of_10.png");
}

div.bet button.value20 {
	background-image: url("../images/coins/Coins_of_20.png");
}

div.bet button.value50 {
	background-image: url("../images/coins/Coins_of_50.png");
}

div.bet button.value100 {
	background-image: url("../images/coins/Coins_of_100.png");
}






div.play {
	margin-left: 135px;
	margin-top: 10px;
	margin-right: 135px;
	display: flex;
	justify-content: center;
    gap: 20px;
}

div.play button {
	display: block;
	
	padding: 30px;
    width: 24%;
	
	text-decoration: none;
	text-align: center;
	
	font-family: inherit;
	font-size: 25px;

    border: none;

    border-radius: 6px;
}

button.normal {
    background-color: #383838;
    color: white;

	cursor: pointer;
}

button.normal:hover {
	background-color: #4e4e4e;
	transition: 0.2s;
}

button.white {
    background-color: white;
    color: black;
}

button.white:hover {
	background-color: #979797;
	transition: 0.2s;
}

button.red {
	background-color: rgb(255, 0, 0);
	color: white;
}

button.red:hover {
	background-color: rgb(170, 1, 1);
	transition: 0.2s;
}

button.green {
	background-color: rgb(8, 170, 8);
	color: black;
}

button.green:hover {
	background-color: rgb(1, 120, 1);
	transition: 0.2s;
}

button.grayish {
	background-color: gray;
	color: rgb(65, 65, 65);

	cursor: not-allowed;
}
</style>
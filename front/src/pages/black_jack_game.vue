<script setup>
import { API_URL, FRONT_URL } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'
import { useRoute } from 'vue-router'

import router from '@/router'

import { ref, nextTick, onMounted } from 'vue'

// ------------ player control ------------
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

async function dealerTurn(card)
{
	if (isAnimating.value) return

	isAnimating.value = true

	const value = `${card[0]}${card[1]}`
	const suit = card[2]

	dealerCards.value.push
	({
		image: `url(${FRONT_URL}/src/images/cards/${cardSuits[suit]}/${cardValues[value]}_of_${cardSuits[suit]}.png)`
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
	
	await Draw.value.animate
	(
		[
			{ transform: 'translate(0, 0) rotate(210deg)' },
			{ transform: `translate(${x}px, ${y}px)` }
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

async function putDealerCards(cards)
{
	for (let i = 1; i < cards.length; i++)
	{
		await dealerTurn(cards[i])
	}
}



const player1Hands = ref([])
const playing_index = ref(0)

function draw_card(card, index)
{
	const value = `${card[0]}${card[1]}`
	const suit = card[2]

	player1Hands.value[index].push
	({
		image: `url(${FRONT_URL}/src/images/cards/${cardSuits[suit]}/${cardValues[value]}_of_${cardSuits[suit]}.png)`
	})
}

async function putPlayerCards(cards)
{
	player1Hands.value.push([])

	for (let i = 0; i < cards.length; i++)
	{
		draw_card(cards[i], 0)
		await nextTick()
		await Player_Draw(0)
	}
}
// onMounted(putPlayerCards)

async function addPlayerCard(card, index)
{
	draw_card(card, index)
	await nextTick()
	await Player_Draw(index)
}

// async function Split()
// {
// 	if (player1Hands.value[playing_index.value].length != 2)
// 		return

// 	const tmp = player1Hands.value[playing_index.value].pop()
// 	await nextTick()

// 	player1Hands.value.push([])
// 	player1Hands.value[player1Hands.value.length - 1].push(tmp)

// 	draw_card('05H', playing_index.value)
// 	await nextTick()
// 	await Player_Draw(playing_index.value)

// 	draw_card('QUS', player1Hands.value.length - 1)
// 	await nextTick()
// 	await Player_Draw(player1Hands.value.length - 1)
// }

// async function hit()
// {
// 	draw_card('03D', playing_index.value)
// 	await nextTick()
// 	await Player_Draw(playing_index.value)
// }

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
			{ transform: 'translate(0, 0) rotate(210deg)' },
			{ transform: `translate(${x}px, ${y}px)` }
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



// ------------ user control ------------
const route = useRoute()

const role = ref('')
const user = ref('')

async function close_game()
{
	const id = route.params.id

	const response = await fetch(`${API_URL}/rooms/${id}`,
	{
		method: 'DELETE',
		credentials: 'include',
	})

	if (!response.ok)
	{
		console.error('delete failed')
		return
	}
	router.push('/black_jack')
}

async function leave()
{
	const id = route.params.id

	const response = await fetch(`${API_URL}/rooms/${id}/leave`,
	{
		method: 'POST',
		credentials: 'include',
	})

	if (!response.ok)
	{
		console.error('fail leave')
		return
	}
	router.push('/black_jack')
}


async function becomeGuest()
{
	const id = route.params.id

	const response = await fetch(`${API_URL}/rooms/${id}/becomeGuest`,
	{
			method: 'POST',
			credentials: 'include',
	})

	const data = await response.json()

	if (!response.ok)
	{
		console.error('error:', data)
		return
	}

	console.log(data.message)
	role.value = data.role
}

async function becomeSpectator()
{
	const id = route.params.id
	const response = await fetch(`${API_URL}/rooms/${id}/becomeSpectator`,
	{
			method: 'POST',
			credentials: 'include',
	})

	const data = await response.json()

	// if (response abort) avec socket.io
	// {
	// 	alert('abort')
	// 	router.push('/black_jack')
	// 	return
	// }

	if (!response.ok)
	{
		console.log('error: ', data)
		return
	}
	role.value = data.participant.role
}

async function start()
{
	const id = route.params.id
	const response = await fetch(`${API_URL}/round/${id}/start`,
	{
		method: 'POST',
		credentials: 'include',
		headers:
		{
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(
		{
			'bet': playerbet.value
		})
	})

	const data = await response.json()
	if (!response.ok)
	{
		console.log('error', data)
		return
	}
	console.log('game cree', data)

	await putPlayerCards(data.hand.cards)

	if (data.isFinished)
		await putDealerCards(data.dealerCards)
	else
		await dealerTurn(data.dealerCards[0])
}

async function hit()
{
	if (!playable())
		return
	const id = route.params.id
	const response = await fetch(`${API_URL}/hand/${id}/hit`,
	{
		method: 'POST',
		credentials: 'include',
	})

	const data = await response.json()
	console.log(data)

	if (!response.ok)
	{
		console.log(data)
		return
	}

	const played = data.hands[data.playedIndex]
	await addPlayerCard(played.cards[played.cards.length - 1], data.playedIndex)
	playing_index.value = data.activeIndex

	if (data.isFinished && Array.isArray(data.dealerCards))
	{
    	await putDealerCards(data.dealerCards)
	}
}

async function double()
{
	const id = route.params.id
	const response = await fetch(`${API_URL}/hand/${id}/double`,
	{
		method: 'POST',
		credentials: 'include',
	})

	const data = await response.json()
	console.log(data)

	if (!response.ok)
	{
		console.log(data)
		return
	}

	const played = data.hands[data.playedIndex]
	await addPlayerCard(played.cards[played.cards.length - 1], data.playedIndex)
	playing_index.value = data.activeIndex

	if (data.isFinished)
		await putDealerCards(data.dealerCards)
}

async function split()
{
	const id = route.params.id
	const response = await fetch(`${API_URL}/hand/${id}/split`,
	{
		method: 'POST',
		credentials: 'include',
	})

	const data = await response.json()	
	console.log(data)

	if (!response.ok)
	{
		console.log(data)
		return
	}

	const currentIndex = playing_index.value
	const moved = player1Hands.value[currentIndex].pop()
	player1Hands.value.push([moved])

	await nextTick()

	await addPlayerCard(data.hands[currentIndex].cards[1], currentIndex)
	await addPlayerCard(data.hands[data.hands.length - 1].cards[1], data.hands.length - 1)

	playing_index.value = data.activeIndex
	await nextTick()

	playing_index.value = data.activeIndex
}

async function stay()
{
	const id = route.params.id
	const response = await fetch(`${API_URL}/hand/${id}/stay`,
	{
		method: 'POST',
		credentials: 'include',
	})

	const data = await response.json()
	console.log(data)

	if (!response.ok)
	{
		console.log(data)
		return
	}

	playing_index.value = data.activeIndex

	if (data.isFinished)
		await putDealerCards(data.dealerCards)
}

async function me()
{
	const id = route.params.id
	const response = await fetch(`${API_URL}/rooms/${id}/me`,
	{
		method: 'GET',
		credentials: 'include',
	})

	const data = await response.json()

	if (!response.ok)
	{
		console.log('error', data)
		return
	}

	role.value = data.participant.role
	user.value = data.user
}

const showInvite = ref(false)

const friendList = ref ([])

friendList.value.push("friend 1")
friendList.value.push("friend 2")

function openInvite()
{
	showInvite.value = true

	// remplir la liste des amis
}

onMounted(me)
</script>






<template>
	<Side_nav/>
	<Side_nav_game/>

	<div class="auth">
		<button class="confirm" @click="start" >start </button>
		<button v-if="role === 'spectator'" class="confirm" @click="becomeGuest" >play </button>
		<button v-if="role === 'guest' || role === 'host'" class="close" @click="becomeSpectator" >spectate </button>
		<button class="confirm" @click="openInvite" >invite </button>
		<button class="close" @click="leave" >leave </button>
		<button v-if="role === 'host'" class="delete" @click="close_game" >close game </button>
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
		<button @click="dealerTurn('JAS')">dealer</button>
		<button @click="playerTurn">player turn</button>
		<button @click="switch_betTime">switch betTime</button>
		<button @click="switch_playTime">switch playTime</button>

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



		<div class="player1">
			<div class="profile">
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>{{ user.username }}</h2>
						<p>{{ user?.wallet?.balance ?? 0 }}</p>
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

				<div class="coins">
					<div
						v-for="(coin, index) in player1Coins"
						:key="index"
						class="player1-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPosition(index) }"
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
		<button :class="{normal: doublePlayable(), grayish: !doublePlayable()}" @click="double" >Double</button>
		<button :class="{normal: playable(), grayish: !playable()}" @click="hit" >Hit</button>
		<button :class="{normal: playable(), grayish: !playable()}" @click="stay" >Stay</button>
		<button :class="{normal: splitPlayable(), grayish: !splitPlayable()}" @click="split" >Split</button>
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
	background-color: #c42d2d;
	color: white;
}

div.auth button.delete:hover {
	background-color: #ff0000;
	color: white;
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
	background-image: url("../images/cyan_carpet.webp");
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






div.player1 div.player1-bet {
	position: absolute;

	bottom: 0;
	left: 50%;
	transform: translate(-50%, 0);

	width: 85px;
	height: 90px;

	border-radius: 6px;

	border-style: solid;
	border-width: 3px;
	border-color: white;
}

div.player1 div.player1-bet p {
	margin: 0;
	padding: 2px;
}

div.player1 div.coins {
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

.grayish {
	background-color: gray;
	color: rgb(65, 65, 65);

	cursor: not-allowed;
}
</style>
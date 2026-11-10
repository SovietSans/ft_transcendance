<script setup>
import { API_URL } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'
import { useRoute } from 'vue-router'

import router from '@/router'

import { ref, nextTick, onMounted } from 'vue'

const role = ref('')
const user = ref('')

//animation
const drawPile = ref(null)
const Draw = ref(null)
const isAnimating = ref(false)
const player1Coins = ref([])
const PutBet = ref (null)


// const started = ref(false)

const playerbet = ref(0)

const dealerCards = ref([])
const player1Cards = ref([])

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

async function AddtoBet(value, event)
{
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

	const start = event.currentTarget.getBoundingClientRect()
	const startCenterX = start.left + start.width / 2
	const startCenterY = start.top + start.height / 2

	const end = document.querySelector('.player1-bet').getBoundingClientRect()
	const endCenterX = end.left + end.width / 2
	const endCenterY = end.top + end.height / 2

	const x = endCenterX - startCenterX
	const y = endCenterY - startCenterY

	PutBet.value.style.left = `${startCenterX}px`
	PutBet.value.style.top = `${startCenterY}px`
	PutBet.value.style.backgroundImage = image
	PutBet.value.style.opacity = '1'

	PutBet.value.animate
	(
		[
			{
				transform: 'translate(-50%, -50%)'
			},
			{
				transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
			}
		],
		{
			duration: 400,
			easing: 'ease-out',
			fill: 'forwards'
		}
	).finished.then(() =>
	{
		PutBet.value.style.opacity = '0'

		PutBet.value.style.transform = 'translate(-50%, -50%)'
	})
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

function Reset()
{
	playerbet.value = 0
	player1Coins.value = []
}

const route = useRoute()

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

onMounted(me)

</script>






<template>
	<Side_nav/>
	<Side_nav_game/>

	<div class="auth">
		<button class="confirm" @click="start" >start </button>
		<button v-if="role === 'spectator'" class="confirm" @click="becomeGuest" >play </button>
		<button v-if="role === 'guest' || role === 'host'" class="close" @click="becomeSpectator" >spectate </button>
		<button class="confirm" @click="showInvite = true" >invite </button>
		<button class="close" @click="leave" >leave </button>
		<button v-if="role === 'host'" class="delete" @click="close_game" >close game </button>
	</div>

	<div class="board">
		<button @click="Dealer_Draw">dealer </button>
		<button @click="Player_Draw">player1 </button>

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
			<h3>{{ user.username }}</h3> 
			<!-- user.wallet.balance pour afficher largent -->

			<TransitionGroup class="player1-cards" tag="div" name="player1-cards-anim">
				<div
					v-for="(card, index) in player1Cards"
					:key="index"
					class="player1-card-list"
					:class="{ 'card-hidden': !card.visible }"
					:style="{ left: `calc(50% - 31.5px + ${(index - (player1Cards.length - 1) / 2) * 10}px)`, top: `${index * 15}px`}"
				></div>
			</TransitionGroup>

			<div class="player1-bet">
				<p>{{ playerbet }}</p>
				<button @click="Reset">clear</button>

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
		
		<div class="bet">
			<button class="value1" @click="AddtoBet(1, $event)"></button>
			<button class="value2" @click="AddtoBet(2, $event)"></button>
			<button class="value5" @click="AddtoBet(5, $event)"></button>
			<button class="value10" @click="AddtoBet(10, $event)"></button>
			<button class="value20" @click="AddtoBet(20, $event)"></button>
			<button class="value50" @click="AddtoBet(50, $event)"></button>
			<button class="value100" @click="AddtoBet(100, $event)"></button>
		</div>

		<div ref="PutBet" class="put_bet"></div>
	</div>
	<div class="play">
		<button>Double</button>
		<button>Hit</button>
		<button>Stay</button>
		<button>Split</button>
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



div.board {
	background-image: url("../images/cyan_carpet.webp");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	margin-left: 115px;
	margin-right: 115px;
	margin-top: 1cap;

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

	height: 300px;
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

div.player1 div.player1-bet button {
	position: absolute;

	top: 0;
	right: 0;

	font-family: inherit;
	font-size: 15px;

	cursor: pointer;
	border: none;

	color: white;
	background-color: #383838;

	border-radius: 6px;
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
	
	width: 60px;
	max-width: 60px;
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
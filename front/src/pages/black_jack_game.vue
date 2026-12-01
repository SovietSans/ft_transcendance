<script setup>
import { SOCKET, API_URL, FRONT_URL } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'
import { useRoute } from 'vue-router'

import router from '@/router'

import { ref, nextTick, onMounted } from 'vue'



const onConnect = () => console.log('socket connected', SOCKET.id)
const onError = (e) => console.log('socket error:', e.message)
const onAnyLog = (event, ...args) => console.log('socket event:', event, args)


onMounted(() => {
	// getter()
	SOCKET.on('connect', onConnect)
	SOCKET.on('connect_error', onError)
	SOCKET.onAny(onAnyLog)
	SOCKET.on('message:new', onMessage)
	if (!SOCKET.connected)
		SOCKET.connect()
})


onBeforeUnmount(() => {
	SOCKET.off('connect', onConnect)
	SOCKET.off('connect_error', onError)
	SOCKET.offAny(onAnyLog)
	SOCKET.off('message:new', onMessage)
})


const onMessage = (msg) => {
	if (msg.chatUserId !== chatId.value)
	{

	}
	console.log("message receive")
//	 message_send.value++
}

async function sendMessage()
{
	const response = await fetch(`${API_URL}/messages`,
	{
		method: 'POST',
		credentials: 'include',
		headers:
		{
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(
		{
			'chatUserId': userId.value,
			'chatId': chatId.value,
			'message': "<les données à envoyer>"
		})
	})
	if (!response.ok)
	{
		throw new Error(response.status)
	}
}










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

function getCoinPosition(index, radius)
{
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

const player2bet = ref(115)
const player2Coins = ref([])
const player3bet = ref(115)
const player3Coins = ref([])
const player4bet = ref(115)
const player4Coins = ref([])
const player5bet = ref(115)
const player5Coins = ref([])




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

async function Dealer_Draw(card)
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
const player2Hands = ref([])
const player3Hands = ref([])
const player4Hands = ref([])
const player5Hands = ref([])


async function PlayerDraw(playerHands, playerNum, handIndex, card)
{
	const value = `${card[0]}${card[1]}`
	const suit = card[2]

	playerHands[handIndex].push
	({
		image: `url(${FRONT_URL}/src/images/cards/${cardSuits[suit]}/${cardValues[value]}_of_${cardSuits[suit]}.png)`
	})

	await nextTick()
	await PlayerDrawAnimation(playerHands, playerNum, handIndex)
}

async function putPlayerCards(cards)
{
	player1Hands.value.push([])

	for (let i = 0; i < cards.length; i++)
	{
		draw_card(cards[i], 0)
		await nextTick()
		await PlayerDraw(0)
	}
}
// onMounted(putPlayerCards)

async function addPlayerCard(card, index)
{
	draw_card(card, index)
	await nextTick()
	await PlayerDraw(index)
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

async function PlayerDrawAnimation(playerHands, playerNum, handIndex) {
	if (isAnimating.value) return
	isAnimating.value = true

	const pile = drawPile.value.getBoundingClientRect()
	const pileCenterX = pile.left + pile.width / 2
	const pileCenterY = pile.top + pile.height / 2

	const container = document.querySelector(`.player${playerNum}-hand-${handIndex}`).getBoundingClientRect()

	let lefting = 5
	let topping = 15
	let topmarg = 62

	let height = 88
	let width = 63

	if (playerNum != 1)
	{
		lefting = 1.5

		height = 66
		width = 48
	}

	const targetCenterX = container.left + container.width / 2 + (playerHands[handIndex].length - 1) * lefting
	const targetCenterY = container.top + topmarg + (playerHands[handIndex].length - 1) * topping
	
	const x = targetCenterX - pileCenterX
	const y = targetCenterY - pileCenterY
	
	Draw.value.style.opacity = '1'
	
	await Draw.value.animate
	(
		[
			{
				transform: 'translate(0, 0) rotate(210deg)',
				width: '63px',
				height: '88px'
			},
			{
				transform: `translate(${x}px, ${y}px)`,
				width: `${width}px`,
				height: `${height}px`
			}
		],
		{
			duration: 800,
			easing: 'ease-out',
			fill: 'forwards'
		}
	).finished.then(() =>
	{
		playerHands[handIndex][playerHands[handIndex].length - 1].visible = true

		Draw.value.style.opacity = '0'
		Draw.value.style.transform = 'translate(0, 0) rotate(210deg)'
		Draw.value.style.width = '63px'
		Draw.value.style.height = `88px`
		
		isAnimating.value = false
	})
}

async function playerTurn()
{
	player1Hands.value.push([])

	await PlayerDraw(player1Hands.value, 1, 0, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 0, '10H')
	await PlayerDraw(player1Hands.value, 1, 0, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 0, '10H')
	await PlayerDraw(player1Hands.value, 1, 0, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 0, '10H')

	player1Hands.value.push([])

	await PlayerDraw(player1Hands.value, 1, 1, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 1, '10H')

	player1Hands.value.push([])

	await PlayerDraw(player1Hands.value, 1, 2, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 2, '10H')

	player1Hands.value.push([])

	await PlayerDraw(player1Hands.value, 1, 3, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 3, '10H')
	await PlayerDraw(player1Hands.value, 1, 3, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 3, '10H')
	await PlayerDraw(player1Hands.value, 1, 3, 'ACC')
	await PlayerDraw(player1Hands.value, 1, 3, '10H')
}

async function players()
{
	player2Hands.value.push([])

	await PlayerDraw(player2Hands.value, 2, 0, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 0, '10H')
	await PlayerDraw(player2Hands.value, 2, 0, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 0, '10H')
	await PlayerDraw(player2Hands.value, 2, 0, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 0, '10H')

	player2Hands.value.push([])

	await PlayerDraw(player2Hands.value, 2, 1, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 1, '10H')

	player2Hands.value.push([])

	await PlayerDraw(player2Hands.value, 2, 2, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 2, '10H')

	player2Hands.value.push([])

	await PlayerDraw(player2Hands.value, 2, 3, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 3, '10H')
	await PlayerDraw(player2Hands.value, 2, 3, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 3, '10H')
	await PlayerDraw(player2Hands.value, 2, 3, 'ACC')
	await PlayerDraw(player2Hands.value, 2, 3, '10H')

	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player2Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})



	player3Hands.value.push([])

	await PlayerDraw(player3Hands.value, 3, 0, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 0, '10H')
	await PlayerDraw(player3Hands.value, 3, 0, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 0, '10H')
	await PlayerDraw(player3Hands.value, 3, 0, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 0, '10H')

	player3Hands.value.push([])

	await PlayerDraw(player3Hands.value, 3, 1, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 1, '10H')

	player3Hands.value.push([])

	await PlayerDraw(player3Hands.value, 3, 2, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 2, '10H')

	player3Hands.value.push([])

	await PlayerDraw(player3Hands.value, 3, 3, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 3, '10H')
	await PlayerDraw(player3Hands.value, 3, 3, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 3, '10H')
	await PlayerDraw(player3Hands.value, 3, 3, 'ACC')
	await PlayerDraw(player3Hands.value, 3, 3, '10H')

	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player3Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})



	player4Hands.value.push([])

	await PlayerDraw(player4Hands.value, 4, 0, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 0, '10H')
	await PlayerDraw(player4Hands.value, 4, 0, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 0, '10H')
	await PlayerDraw(player4Hands.value, 4, 0, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 0, '10H')

	player4Hands.value.push([])

	await PlayerDraw(player4Hands.value, 4, 1, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 1, '10H')

	player4Hands.value.push([])

	await PlayerDraw(player4Hands.value, 4, 2, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 2, '10H')

	player4Hands.value.push([])

	await PlayerDraw(player4Hands.value, 4, 3, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 3, '10H')
	await PlayerDraw(player4Hands.value, 4, 3, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 3, '10H')
	await PlayerDraw(player4Hands.value, 4, 3, 'ACC')
	await PlayerDraw(player4Hands.value, 4, 3, '10H')

	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player4Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})



	player5Hands.value.push([])

	await PlayerDraw(player5Hands.value, 5, 0, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 0, '10H')
	await PlayerDraw(player5Hands.value, 5, 0, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 0, '10H')
	await PlayerDraw(player5Hands.value, 5, 0, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 0, '10H')

	player5Hands.value.push([])

	await PlayerDraw(player5Hands.value, 5, 1, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 1, '10H')

	player5Hands.value.push([])

	await PlayerDraw(player5Hands.value, 5, 2, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 2, '10H')

	player5Hands.value.push([])

	await PlayerDraw(player5Hands.value, 5, 3, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 3, '10H')
	await PlayerDraw(player5Hands.value, 5, 3, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 3, '10H')
	await PlayerDraw(player5Hands.value, 5, 3, 'ACC')
	await PlayerDraw(player5Hands.value, 5, 3, '10H')

	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_1.png)'})
	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_10.png)'})
	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
	player5Coins.value.push({image: 'url(http://localhost:5173/src/images/coins/Coins_of_100.png)'})
}

async function p2draw()
{
	player2Hands.value.push([])

	await PlayerDraw(player2Hands.value, 2, 0, '02S')
	await PlayerDraw(player2Hands.value, 2, 0, '03S')
	await PlayerDraw(player2Hands.value, 2, 0, '04S')
	await PlayerDraw(player2Hands.value, 2, 0, '05S')
	await PlayerDraw(player2Hands.value, 2, 0, '06S')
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
		<button class="confirm" @click="start" >{{ $t('blackjackGame.start') }} </button>
		<button v-if="role === 'spectator'" class="confirm" @click="becomeGuest" >{{ $t('blackjackGame.play') }} </button>
		<button v-if="role === 'guest' || role === 'host'" class="close" @click="becomeSpectator" >{{ $t('blackjackGame.spectate') }} </button>
		<button class="confirm" @click="openInvite" >{{ $t('common.invite') }} </button>
		<button class="close" @click="leave" >{{ $t('common.leave') }} </button>
		<button v-if="role === 'host'" class="delete" @click="close_game" >{{ $t('blackjackGame.closeGame') }} </button>
	</div>

	<div v-if="showInvite" class="overlay">
		<div class="popup">
			<button @click="showInvite = false">{{ $t('common.close') }}</button>
			<h2>{{ $t('blackjackGame.inviteFriends') }}</h2>
	
			<div class="friends_list">
				<div class="friend"
					v-for="friend in friendList"
					:key="friend">
						<p>{{ friend }}</p>
						<button>{{ $t('common.invite') }}</button>
				</div>
			</div>
		</div>
	</div>

	<div class="board">
		<button @click="dealerTurn('JAS')">{{ $t('blackjackGame.debug.dealer') }}</button>
		<button @click="playerTurn">{{ $t('blackjackGame.debug.playerTurn') }}</button>
		<button @click="switch_betTime">{{ $t('blackjackGame.debug.switchBetTime') }}</button>
		<button @click="switch_playTime">{{ $t('blackjackGame.debug.switchPlayTime') }}</button>
		<button @click="players">{{ $t('blackjackGame.debug.full') }}</button>
		<button @click="p2draw">{{ $t('blackjackGame.debug.p2draw') }}</button>

		<div class="dealer">
			<h3>{{ $t('blackjackGame.dealer') }}</h3>
			<TransitionGroup class="dealer-cards" tag="div" name="dealer-cards-anim">
				<div
					v-for="(card, index) in dealerCards"
					:key="index"
					class="dealer-card-list"
					:class="{ 'card-hidden': !card.visible }"
					:style="{backgroundImage: card.image}"
				></div>
			</TransitionGroup>
			<p>20</p>
		</div>



		<Transition name="player1-anim">
			<div
				class="player1"
				:class="{ 'lowered': !betTime }">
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
						:key="handIndex"
						class="player1-hand"
						:class="`player1-hand-${handIndex}`"
					>
						<p key="handscore">{{ $t('blackjackGame.blackjack') }}</p>
						<div
							v-for="(card, index) in hand"
							:key="index"
							class="player1-card-list"
							:class="{ 'card-hidden': !card.visible }"
							:style="{ left: `calc(50% - 31.5px + ${(index - (hand.length - 1) / 2) * 10}px)`, top: `${index * 18 + 18}px`, backgroundImage: card.image}"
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
							:style="{ backgroundImage: coin.image, ...getCoinPosition(index, 23) }"
						></div>
					</div>
				</div>
			</div>
		</Transition>



		<div class="player2 & players">
			<div class="profile">
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>player 2</h2>
						<p>wallet 2</p>
					</div>
				</router-link>
			</div>

			<div class="players-cards">
				<TransitionGroup
					tag="div" name="players-cards-anim"
					v-for="(hand, handIndex) in player2Hands"
					:key="hand"
					class="players-hand"
					:class="`player2-hand-${handIndex}`">
					<p key="handsocre">20</p>
					<div
						v-for="(card, index) in hand"
						:key="index"
						class="players-card-list"
						:class="{ 'card-hidden': !card.visible }"
						:style="{ left: `calc(50% - 23px + ${(index - (hand.length - 1) / 2) * 7}px)`, top: `${index * 14 + 18}px`, backgroundImage: card.image}"
					></div>
				</TransitionGroup>
			</div>

			<div class="players-bet">
				<p>{{ player2bet }}</p>

				<div class="players-coins">
					<div
						v-for="(coin, index) in player2Coins"
						:key="index"
						class="players-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPosition(index, 14) }"
					></div>
				</div>
			</div>
		</div>



		<div class="player3 & players">
			<div class="profile">
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>player 3</h2>
						<p>wallet 3</p>
					</div>
				</router-link>
			</div>

			<div class="players-cards">
				<TransitionGroup
					tag="div" name="players-cards-anim"
					v-for="(hand, handIndex) in player3Hands"
					:key="hand"
					class="players-hand"
					:class="`player3-hand-${handIndex}`">
					<p key="handsocre">20</p>
					<div
						v-for="(card, index) in hand"
						:key="index"
						class="players-card-list"
						:class="{ 'card-hidden': !card.visible }"
						:style="{ left: `calc(50% - 23px + ${(index - (hand.length - 1) / 2) * 7}px)`, top: `${index * 14 + 18}px`, backgroundImage: card.image}"
					></div>
				</TransitionGroup>
			</div>

			<div class="players-bet">
				<p>{{ player3bet }}</p>

				<div class="players-coins">
					<div
						v-for="(coin, index) in player3Coins"
						:key="index"
						class="players-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPosition(index, 14) }"
					></div>
				</div>
			</div>
		</div>



		<div class="player4 & players">
			<div class="profile">
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>player 4</h2>
						<p>wallet 4</p>
					</div>
				</router-link>
			</div>

			<div class="players-cards">
				<TransitionGroup
					tag="div" name="players-cards-anim"
					v-for="(hand, handIndex) in player4Hands"
					:key="hand"
					class="players-hand"
					:class="`player4-hand-${handIndex}`">
					<p key="handsocre">20</p>
					<div
						v-for="(card, index) in hand"
						:key="index"
						class="players-card-list"
						:class="{ 'card-hidden': !card.visible }"
						:style="{ left: `calc(50% - 23px + ${(index - (hand.length - 1) / 2) * 7}px)`, top: `${index * 14 + 18}px`, backgroundImage: card.image}"
					></div>
				</TransitionGroup>
			</div>

			<div class="players-bet">
				<p>{{ player4bet }}</p>

				<div class="players-coins">
					<div
						v-for="(coin, index) in player4Coins"
						:key="index"
						class="players-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPosition(index, 14) }"
					></div>
				</div>
			</div>
		</div>



		<div class="player5 & players">
			<div class="profile">
				<router-link to="/profile">
					<div class="pp"></div>
					<div>
						<h2>player 5</h2>
						<p>wallet 5</p>
					</div>
				</router-link>
			</div>

			<div class="players-cards">
				<TransitionGroup
					tag="div" name="players-cards-anim"
					v-for="(hand, handIndex) in player5Hands"
					:key="hand"
					class="players-hand"
					:class="`player5-hand-${handIndex}`">
					<p key="handsocre">20</p>
					<div
						v-for="(card, index) in hand"
						:key="index"
						class="players-card-list"
						:class="{ 'card-hidden': !card.visible }"
						:style="{ left: `calc(50% - 23px + ${(index - (hand.length - 1) / 2) * 7}px)`, top: `${index * 14 + 18}px`, backgroundImage: card.image}"
					></div>
				</TransitionGroup>
			</div>

			<div class="players-bet">
				<p>{{ player5bet }}</p>

				<div class="players-coins">
					<div
						v-for="(coin, index) in player5Coins"
						:key="index"
						class="players-bet-list"
						:style="{ backgroundImage: coin.image, ...getCoinPosition(index, 14) }"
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
		<button class="normal" @click="Reset" >{{ $t('blackjackGame.clearBet') }}</button>
		<button class="green" v-if="!ready" @click="ready = true" >{{ $t('blackjackGame.ready') }}</button>
		<button class="red" v-else @click="ready = false" >{{ $t('blackjackGame.unready') }}</button>
	</div>


	
	<div v-if="!betTime" class="play">
		<button :class="{normal: doublePlayable(), grayish: !doublePlayable()}" @click="double" >{{ $t('blackjackGame.double') }}</button>
		<button :class="{normal: playable(), grayish: !playable()}" @click="hit" >{{ $t('blackjackGame.hit') }}</button>
		<button :class="{normal: playable(), grayish: !playable()}" @click="stay" >{{ $t('blackjackGame.stay') }}</button>
		<button :class="{normal: splitPlayable(), grayish: !splitPlayable()}" @click="split" >{{ $t('blackjackGame.split') }}</button>
	</div>
</template>






<style scoped>
div.auth {
	position: fixed;
	right: 10px;
	bottom: 10px;

	width: 95px;

	display: flex;
	flex-direction: column;
	gap: 20px;

	z-index: 1001;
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

	width: 450px;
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
	width: 1674px;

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

div.dealer p {
	margin: 5px;
	
	text-align: center;
	font-size: 20px;
}






div.player1 {
	position: absolute;

	bottom: 100px;
	left: 50%;
	transform: translate(-50%, 0);

	height: 360px;
	width: 530px;

	transition: bottom 0.5s ease;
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

div.player1-hand p {
	margin: 0;

	text-align: center;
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

.player1-cards-anim-move {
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
	bottom: 130px;
	left: 200px;
}

div.player3 {
	bottom: 130px;
	right: 200px;
}

div.player4 {
	top: 50px;
	left: 30px;
}

div.player5 {
	top: 50px;
	right: 30px;
}



div.players {
	position: absolute;

	height: 295px;
	width: 360px;
}

div.players-cards {
	display: flex;
	gap: 10px;

	justify-content: center;
}

div.players-hand {
	position: relative;

	width: 80px;
}

div.players-hand p {
	margin: 0;

	text-align: center;
}

div.players div.players-card-list {
	position: absolute;

	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	height: 66px; 
	width: 48px;

		border-radius: 6px;
}

div.players div.card-hidden {
	visibility: hidden;
}

.players-cards-anim-move {
		transition: transform 0.6s ease-out;
}






div.players div.players-bet {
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

div.players div.players-bet p {
	margin: 0;
	padding: 2px;
}

div.players div.players-coins {
		position: absolute;

		left: 50%;
		top: 50%;
}

div.players div.players-bet-list {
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
	right: 450px;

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
	right: 450px;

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

	width: 1674px;

	display: flex;
	justify-content: center;
		gap: 20px;
}

div.play button {
	display: block;
	
	padding: 30px;
		width: 300px;
	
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



@media screen and (max-width: 800px) {
	div.auth {
		padding: 10px;
		right: 0;
		bottom: 0;

			background-color: #383838;

		border-radius: 6px;
	}

	div.overlay {
		left: 10px;
	}

	div.board {
		margin-left: 10px;
		margin-right: 10px;
	}

	div.play {
		margin-left: 10px;
		margin-right: 10px;
	}
}
</style>
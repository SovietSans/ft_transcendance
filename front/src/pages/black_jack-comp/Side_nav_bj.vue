<script setup>
import { ref } from 'vue'

const showTuto = ref(false)
const showRules = ref(false)

const showSNav = ref(false)

function toggleSNav()
{
	showSNav.value = !showSNav.value
}
</script>

<template>
    <button @click="toggleSNav" class="open_snav" :class="{ bopen: showSNav }">
		{{ showSNav ? '=>' : '<=' }}
	</button>

	<nav :class="{ open: showSNav }">
		<ul>
			<li>
				<button @click="showTuto = true">
					tutorial
				</button>
			</li>
			<li>
				<button @click="showRules = true">
					rules
				</button>
			</li>
		</ul>
	</nav>

	<div v-if="showTuto" class="overlay">
        <div class="popup">
            <button class="close" @click="showTuto = false">
                Close
            </button>
            <h2>Tutorial</h2>
            <p>How to join, create, bet and play BlackJack</p>

			<h3>Join or Create</h3>
			<p><b>--- Click on 'create' ---</b> <br> to open the game creation popup,
				in which you can chose the visibility of your game: <br>
				<b>- a 'public' server </b> can be join by anyone as long as it's not full, <br>
				<b>- a 'private' server </b> can only be join with the right password
				set durring the server creation.
				<br> <br>
				In the 'Server name' section you have to put a unique name for your server,
				it will be visible by every users no matter the visibility of the server,
				please do not put something hurtful or offensive.
				<br> <br>
				Next you have to choose the number of players in your server,
				minimum 1 and maximum 5, it's not important if it's not full.
				<br> <br>
				To finish click on 'create' to create and automaticly join the game
				as the host of the server.
				<br> <br>
				<b>--- Click on 'Join' ---</b> <br> to see the list of server currently open,
				you can see the server names, the number of players in it over the maximum
				and if there is a padlock, it indicate if the server is private
				and it will ask you the password before joining.
				<br> <br>
				Select the server you want to join and click on 'join',
				if the server is public it will instantly join the server,
				if it's private it will open a new popup and ask you the password,
				you can join only with the right one obviously.
			</p>

			<h3>In game Roles</h3>
			<p>In a game there is 3 roles: <br>
				<b>- 'Host' </b> manage the server, he created it and can close it when he want,
				if he leave or become spectator, a new host is choose
				and if there is nobody left in the server, it close automaticly <br>
				<b>- 'Guest' </b> juste play the game, and can leave or become spectator at anytime, <br>
				<b>- 'Spectator' </b> juste see the game and can become a guest if there is room.
				<br> <br>
				To change your role from guest/host to spectator you can click on 'spectate'
				and click on 'play' to go from spectator to guest only.
			</p>

			<h3>Time to Bet</h3>
			<p>After the host start the game, a new round is started, at the start of every rounds,
				you have 15 seconds to click on the coins at the bottom of the board to bet,
				each coins has a value, in Roman numerals: <br>
				<b>- ' I ' equals 1 </b> <br>
				<b>- ' II ' equals 2 </b> <br>
				<b>- ' V ' equals 5 </b> <br>
				<b>- ' X ' equals 10 </b> <br>
				<b>- ' XX ' equals 20 </b> <br>
				<b>- ' L ' equals 50 </b> <br>
				<b>- ' C ' equals 100 </b>
				<br> <br>
				You can click on 'clear bet' to remove every things you've bet,
				at the end of the 15 seconds your bet is locked, if you leave before the end of the round,
				in any way whatsoever, your bet is lost, debited from your account,
				if you didn't bet anything you don't play the round.
				<br> <br>
				At the end of the round, depending if you have lost, draw, win or gets a BlackJack
				you respectively lose, get back, double or multiply by 2.5 your bet, directly put into your account.
			</p>

			<h3>How to Play</h3>
			<p>After the bets, each player receve their 2 card and the dealer get only 1,
				one by one in order (from the host point of view), players have 40 seconds to play,
				if you dont play, you lose your bet and become a spetator.
				<br> <br>
				When it's your turn, the buttons to play goes from greyish to normal (dark grey),
				each buttons respect their action in the rules of the classic blackjack for the hand in play: <br>
				<b>- 'Stay' </b> finish your turn with your actual score <br>
				<b>- 'hit' </b> draw a card and your turn continue <br>
				<b>- 'double' </b> double your bet, draw a card single and finish your turn <br>
				<b>- 'split' </b> split your 2 cards into 2 hand with 2 bet each equal the value of the initial bet,
				a new card is draw on each, then you play each hand in order,
				if you bust (go over 21) your turn is automatically finish
				<br> <br>
				When everyone's turn is finish, the dealer play, following the classic blackjack rules,
				draw at 16 stay at 17, then depending on your score, you lose, draw or win and get what you won.
				<br> <br>
				<b>If you don't know how to play the rules of the classic blackjack that we implemented
					can be found in 'rules' right under the tutorial</b>
			</p>
        </div>
    </div>

	<div v-if="showRules" class="overlay">
        <div class="popup">
            <button class="close" @click="showRules = false">
                Close
            </button>
            <h2>Blackjack Rules</h2>
			<h3>Objective of the Game</h3>
			<p>Beat the dealer by getting as close to 21 as possible without going over.
				You play only against the dealer, not against the other players.
			</p>

			<h3>Card Values</h3>
			<p><b>- 2 through 10: </b> their face value <br>
				<b>- Jack, Queen, King:</b> 10 <br>
				<b>- Ace:</b> 11, or 1 if counting it as 11 would cause your total to exceed 21 <br>
			</p>

			<h3>An Infinite Number of Decks</h3>
			<p>Each card is drawn at random, regardless of which cards have already been dealt:
				it's like playing with an infinite number of decks. The odds never change:
				a card worth 10 always has a 4 in 13 chance of being dealt.
				Counting cards is pointless. The same card can be dealt multiple times,
				even in a single hand.
			</p>

			<h3>The Dealer</h3>
			<p>The dealer receives a single card at the start and draws the rest after the players have played their hands.
				The dealer draws as long as the total is 16 or less, and stops at 17.
				If the dealer has blackjack, it beats all hands except other blackjacks.
			</p>

			<h3>Your Actions</h3>
			<p>You can :
				<b>- Hit:</b> Take as many card as you want. At 21, the hand automatically stands. <br>
				<b>- Stay:</b> Keep your hand as is. <br>
				<b>- Double:</b> Double your bet and take one card. Only possible with two cards in your hand. <br>
				<b>- Split</b> With two cards of the same value, split them into two hands, each with the same bet.
				Two split Aces receive only one card each. <br>
			</p>

			<h3>Payouts</h3>
			<p>the options are: <br>
				<b>- Blackjack (21 with your first two cards):</b> you win 2.5 times your bet <br>
				<b>- Win:</b> You win 2 times your bet <br>
				<b>- Tie:</b> Your bet is returned <br>
				<b>- Loss or bust (over 21)</b> You lose your bet <br>
				A 21 made with two cards after a split counts as a normal win, not as a blackjack.
			</p>
        </div>
    </div>
</template>

<style scoped>
button.open_snav {
	position: fixed;
	top: 0;
	right: 0;

	display: none;

	color: white;
	background-color: #383838;
	
	padding: 10px;
	
	text-decoration: none;
	text-align: center;

	font-family: inherit;
	font-size: 20px;

	border: none;
	cursor: pointer;

	border-radius: 6px;

	z-index: 1000;
}

nav {
	position: fixed;
	top: 0;
	right: 0;
	
	width: 115px;
	height: 100%;

	background-color: #383838;

	z-index: 1000;
}

nav ul {
	list-style: none;
	padding: 0; 
	margin: 0;
}

nav li {
	margin: 10px;
	margin-top: 20px;
}

nav button {
    display: block;
    width: 100%;

    color: white;
	font-family: inherit;
    font-size: inherit;
    text-align: left;
	
    background-color: #202020;

    padding: 10px;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

nav button:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}



div.overlay {
    position: fixed;

    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    background-color: rgba(0, 0, 0, 0.7);

    display: flex;
    justify-content: center;
    align-items: center;

    z-index: 1000;
}

div.popup {
    position: relative;

    width: 600px;
    max-width: 80%;
	max-height: 700px;

    padding: 30px;

    background-color: #383838;
    color: white;

    border-radius: 6px;

	overflow-y: auto;
}

div.popup h2 {
	margin: 0;

	font-size: 45px;
}

div.popup h3 {
	margin: 0;

	font-size: 35px;
}

div.popup p {
	margin: 0;
	margin-bottom: 20px;

	font-size: 18px;
}

button.close {
    position: absolute;

    top: 10px;
    right: 10px;

    background-color: #202020;
    color: white;

    border: none;

    padding: 8px 12px;

    cursor: pointer;

    border-radius: 6px;
}

@media screen and (max-width: 800px) {
	button.open_snav {
		display: block;
	}

	button.bopen {
		transform: translateX(-115px);
        transition: transform 0.3s ease;
	}

	nav {
		transform: translateX(100%);
        transition: transform 0.3s ease;
	}

	nav.open {
		transform: translateX(0);
	}
}
</style>
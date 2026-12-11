<script setup>
import { API_URL, SOCKET, useSocketEvent } from '@/api'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const nb_notif_friends = ref(0)
const nb_notif_chats = ref(0)
const userId = ref(0)

async function me()
{
	const response = await fetch(`${API_URL}/users/me`,
	{
		method: 'GET',
		credentials: 'include',
	})
	if (!response.ok)
	{
		throw new Error(response.status)
	}

	const user = await response.json()
	userId.value = user.id
}

async function count_notif()
{
	nb_notif_chats.value = 0
	nb_notif_friends.value = 0
	const response = await fetch(`${API_URL}/notification/me`,
	{
		method: 'GET',
		credentials: 'include',
	})
	if (!response.ok)
	{
		throw new Error(response.status)
	}

	const notifications = await response.json()
	for (let i = 0; i < notifications.length; i++)
	{
		if (notifications[i].receiverId === userId.value)
		{
			switch (notifications[i].type)
			{
				case 'message' :
					nb_notif_chats.value = nb_notif_chats.value + 1
					break ;
				case 'friend_request' :
					nb_notif_friends.value = nb_notif_friends.value + 1
					break ;
				case 'invite_request' :
					nb_notif_friends.value = nb_notif_friends.value + 1
					nb_notif_chats.value = nb_notif_chats.value + 1
					break ;
				default :
					break ;
			}
		}
	}
}

const showSNav = ref(false)

function toggleSNav()
{
	showSNav.value = !showSNav.value
}

const showPrivPolicy = ref(false)
const showTermOService = ref(false)


const onNotification = (notif) => {
  if (notif.receiverId === userId.value)
	{
	  switch (notif.type)
	  {
	  	case 'message' :
	  		nb_notif_chats.value = nb_notif_chats.value + 1
	  		break ;
	  	case 'friend_request' :
	  		nb_notif_friends.value = nb_notif_friends.value + 1
	  		break ;
	  	case 'invite_request' :
	  		nb_notif_friends.value = nb_notif_friends.value + 1
	  		nb_notif_chats.value = nb_notif_chats.value + 1
	  		break ;
	  	default :
	  		break ;
	  }
  }
}

const onConnect = () => console.log('socket connected', SOCKET.id)
const onError = (e) => console.log('socket error:', e.message)
const onAnyLog = (event, ...args) => console.log('socket event:', event, args)


onMounted(() => {
  me()
  count_notif()
  if (!SOCKET.connected)
  {
    SOCKET.connect()
  }
  SOCKET.onAny(onAnyLog)
})

onBeforeUnmount(() => {
  SOCKET.offAny(onAnyLog)
})

useSocketEvent('connect', onConnect)
useSocketEvent('connect_error', onError)
useSocketEvent(`notification:new`, onNotification)
</script>

<template>
	<button @click="toggleSNav" class="open_snav" :class="{ bopen: showSNav }">
		{{ showSNav ? '<=' : '=>' }}
	</button>

	<nav :class="{ open: showSNav }">
		<ul>
			<li><router-link to="/">
				<p>Home</p>
				<div class="home"></div>
			</router-link></li>

			<li><router-link to="/black_jack">Black Jack</router-link></li>
			
			<li><router-link to="/friends">
				<p>Friends</p>
				<div class="friends"></div>
			</router-link></li>

			<li><router-link to="/chats">
				<p>Chats</p>
				<div class="chats"></div>
			</router-link></li>

			<li><router-link to="/profile">
				<p>Profile</p>
				<div class="profile"></div>
			</router-link></li>
		</ul>
		
		<div class="notif_friends" v-if="nb_notif_friends != 0">{{ nb_notif_friends < 10 ? nb_notif_friends : '9+' }}</div>
		<div class="notif_chats" v-if="nb_notif_chats != 0">{{ nb_notif_chats < 10 ? nb_notif_chats : '9+' }}</div>

		<ul class="bottom">
			<button @click="showPrivPolicy = true">Privacy Policy</button>
			<button @click="showTermOService = true">Terms of Service</button>
		</ul>
	</nav>

	<div v-if="showPrivPolicy" class="overlay">
		<div class="popup">
			<button class="close" @click="showPrivPolicy = false">Close</button>
			<h2>{{ $t('sideNav.privacy1') }}</h2>
			<h3>{{ $t('sideNav.privacy2') }}</h3>
			<p>
				{{ $t('sideNav.privacy3') }}
				{{ $t('sideNav.privacy4') }}
				{{ $t('sideNav.privacy5') }}
				{{ $t('sideNav.privacy6') }}
				{{ $t('sideNav.privacy7') }}
			</p>

			<h3>{{ $t('sideNav.privacy8') }}</h3>
			<p>
				{{ $t('sideNav.privacy9') }}
				{{ $t('sideNav.privacy10') }}
			</p>

			<h3>{{ $t('sideNav.privacy11') }}</h3>
			<p>
				<b>{{ $t('sideNav.privacy12') }}</b> {{ $t('sideNav.privacy13') }}
				<b>{{ $t('sideNav.privacy14') }}</b> {{ $t('sideNav.privacy15') }}
				<b>{{ $t('sideNav.privacy16') }}</b> {{ $t('sideNav.privacy17') }}
				<b>{{ $t('sideNav.privacy18') }}</b> {{ $t('sideNav.privacy19') }}
				<br><br>
				{{ $t('sideNav.privacy20') }}
				{{ $t('sideNav.privacy21') }}
				{{ $t('sideNav.privacy22') }}
				{{ $t('sideNav.privacy23') }}
				{{ $t('sideNav.privacy24') }}
			</p>

			<h3>{{ $t('sideNav.privacy25') }}</h3>
			<p>
				<b>{{ $t('sideNav.privacy26') }}</b> {{ $t('sideNav.privacy27') }}
				<b>{{ $t('sideNav.privacy28') }}</b> {{ $t('sideNav.privacy29') }}
				<b>{{ $t('sideNav.privacy30') }}</b> {{ $t('sideNav.privacy31') }}
				<b>{{ $t('sideNav.privacy32') }}</b> {{ $t('sideNav.privacy33') }}
				<b>{{ $t('sideNav.privacy34') }}</b> {{ $t('sideNav.privacy35') }}
				<br><br>
				<b>{{ $t('sideNav.privacy36') }}</b> {{ $t('sideNav.privacy37') }}
				<br><br>
				{{ $t('sideNav.privacy38') }}
				{{ $t('sideNav.privacy39') }}
			</p>

			<h3>{{ $t('sideNav.privacy40') }}</h3>
			<p>
				<b>{{ $t('sideNav.privacy41') }}</b>
				<br>
				{{ $t('sideNav.privacy42') }}
				{{ $t('sideNav.privacy43') }}
				{{ $t('sideNav.privacy44') }}
				{{ $t('sideNav.privacy45') }}
				<br><br>
				<b>{{ $t('sideNav.privacy46') }}</b>
				<br>
				{{ $t('sideNav.privacy47') }}
				<br><br>
				<b>{{ $t('sideNav.privacy48') }}</b>
				<br>
				{{ $t('sideNav.privacy49') }}
				{{ $t('sideNav.privacy50') }}
			</p>

			<h3>{{ $t('sideNav.privacy51') }}</h3>
			<p>
				{{ $t('sideNav.privacy52') }}
				{{ $t('sideNav.privacy53') }}
				{{ $t('sideNav.privacy54') }}
				{{ $t('sideNav.privacy55') }}
			</p>

			<h3>{{ $t('sideNav.privacy56') }}</h3>
			<p>
				<b>{{ $t('sideNav.privacy57') }}</b> {{ $t('sideNav.privacy58') }}
				<b>{{ $t('sideNav.privacy59') }}</b> {{ $t('sideNav.privacy60') }}
				<b>{{ $t('sideNav.privacy61') }}</b> {{ $t('sideNav.privacy62') }}
				<b>{{ $t('sideNav.privacy63') }}</b> {{ $t('sideNav.privacy64') }}
				<br><br>
				{{ $t('sideNav.privacy65') }}
			</p>

			<h3>{{ $t('sideNav.privacy66') }}</h3>
			<p>
				{{ $t('sideNav.privacy67') }}
				<b>{{ $t('sideNav.privacy68') }}</b>
				{{ $t('sideNav.privacy69') }}
				{{ $t('sideNav.privacy70') }}
				{{ $t('sideNav.privacy71') }}
			</p>

			<h3>{{ $t('sideNav.privacy72') }}</h3>
			<p>
				{{ $t('sideNav.privacy73') }}
				{{ $t('sideNav.privacy74') }}
				{{ $t('sideNav.privacy75') }}
				{{ $t('sideNav.privacy76') }}
				{{ $t('sideNav.privacy77') }}
				{{ $t('sideNav.privacy78') }}
				<br><br>
				{{ $t('sideNav.privacy79') }}
			</p>

			<h3>{{ $t('sideNav.privacy80') }}</h3>
			<p>
				{{ $t('sideNav.privacy81') }}
				{{ $t('sideNav.privacy82') }}
			</p>

			<h3>{{ $t('sideNav.privacy83') }}</h3>
			<p>
				{{ $t('sideNav.privacy84') }}
				{{ $t('sideNav.privacy85') }}
				{{ $t('sideNav.privacy86') }}
				{{ $t('sideNav.privacy87') }}
				{{ $t('sideNav.privacy88') }}
				{{ $t('sideNav.privacy89') }}
				{{ $t('sideNav.privacy90') }}
				{{ $t('sideNav.privacy91') }}
				<br><br>
				{{ $t('sideNav.privacy92') }}
				{{ $t('sideNav.privacy93') }}
				{{ $t('sideNav.privacy94') }}
				
				<br><br>
				{{ $t('sideNav.privacy95') }}
				{{ $t('sideNav.privacy96') }}
				{{ $t('sideNav.privacy97') }}
			</p>
		</div>
	</div>

	<div v-if="showTermOService" class="overlay">
		<div class="popup">
			<button class="close" @click="showTermOService = false">Close</button>

			<h2>{{ $t('sideNav.cgu1') }}</h2>
			<p><b>{{ $t('sideNav.cgu2') }}</b></p>

			<h3>{{ $t('sideNav.cgu3') }}</h3>
			<p>
				{{ $t('sideNav.cgu4') }}
				{{ $t('sideNav.cgu5') }}
				<br>
				<b>{{ $t('sideNav.cgu6') }}</b>
			</p>

			<h3>{{ $t('sideNav.cgu7') }}</h3>
			<p>
				{{ $t('sideNav.cgu8') }}
				{{ $t('sideNav.cgu9') }}
			</p>

			<h3>{{ $t('sideNav.cgu10') }}</h3>
			<p>
				{{ $t('sideNav.cgu11') }}
				{{ $t('sideNav.cgu12') }}
			</p>

			<h3>{{ $t('sideNav.cgu13') }}</h3>
			<p>
				<b>{{ $t('sideNav.cgu14') }}</b>
				<br>
				{{ $t('sideNav.cgu15') }}
				{{ $t('sideNav.cgu16') }}
				{{ $t('sideNav.cgu17') }}
				{{ $t('sideNav.cgu18') }}
				<br><br>
				<b>{{ $t('sideNav.cgu19') }}</b>
				<br>
				{{ $t('sideNav.cgu20') }}
				{{ $t('sideNav.cgu21') }}
				{{ $t('sideNav.cgu22') }}
				<br><br>
				<b>{{ $t('sideNav.cgu23') }}</b>
				<br>
				{{ $t('sideNav.cgu24') }}
				<br><br>
				<b>{{ $t('sideNav.cgu25') }}</b>
				<br>
				{{ $t('sideNav.cgu26') }}
				{{ $t('sideNav.cgu27') }}
				{{ $t('sideNav.cgu28') }}
				{{ $t('sideNav.cgu29') }}
				{{ $t('sideNav.cgu30') }}
				<br><br>
				{{ $t('sideNav.cgu31') }}
			</p>

			<h3>{{ $t('sideNav.cgu32') }}</h3>
			<p>
				{{ $t('sideNav.cgu33') }}
				{{ $t('sideNav.cgu34') }}
			</p>

			<h3>{{ $t('sideNav.cgu35') }}</h3>
			<p>
				<b>{{ $t('sideNav.cgu36') }}</b>
				<br>
				{{ $t('sideNav.cgu37') }}
				{{ $t('sideNav.cgu38') }}
				<br><br>
				<b>{{ $t('sideNav.cgu39') }}</b>
				<br>
				{{ $t('sideNav.cgu40') }}
				{{ $t('sideNav.cgu41') }}
				{{ $t('sideNav.cgu42') }}
				<br><br>
				<b>{{ $t('sideNav.cgu43') }}</b>
				<br>
				{{ $t('sideNav.cgu44') }}
				{{ $t('sideNav.cgu45') }}
				{{ $t('sideNav.cgu46') }}
			</p>

			<h3>{{ $t('sideNav.cgu47') }}</h3>
			<p>
				{{ $t('sideNav.cgu48') }}
				{{ $t('sideNav.cgu49') }}
			</p>

			<h3>{{ $t('sideNav.cgu50') }}</h3>
			<p>
				<b>{{ $t('sideNav.cgu51') }}</b>
				<br>
				{{ $t('sideNav.cgu52') }}
				{{ $t('sideNav.cgu53') }}
				{{ $t('sideNav.cgu54') }}
				{{ $t('sideNav.cgu55') }}
				{{ $t('sideNav.cgu56') }}
				{{ $t('sideNav.cgu57') }}
				<br><br>
				{{ $t('sideNav.cgu58') }}
			</p>

			<h3>{{ $t('sideNav.cgu59') }}</h3>
			<p>
				<b>{{ $t('sideNav.cgu60') }}</b>
				<br>
				{{ $t('sideNav.cgu61') }}
				{{ $t('sideNav.cgu62') }}
				{{ $t('sideNav.cgu63') }}
				<br><br>
				{{ $t('sideNav.cgu64') }}
				{{ $t('sideNav.cgu65') }}
				{{ $t('sideNav.cgu66') }}
				{{ $t('sideNav.cgu67') }}
			</p>

			<h3>{{ $t('sideNav.cgu68') }}</h3>
			<p>
				{{ $t('sideNav.cgu69') }}
				{{ $t('sideNav.cgu70') }}
			</p>

			<h3>{{ $t('sideNav.cgu71') }}</h3>
			<p>
				{{ $t('sideNav.cgu72') }}
				{{ $t('sideNav.cgu73') }}
				{{ $t('sideNav.cgu74') }}
				<br>
				{{ $t('sideNav.cgu75') }}
				{{ $t('sideNav.cgu76') }}
				{{ $t('sideNav.cgu77') }}
			</p>

			<h3>{{ $t('sideNav.cgu78') }}</h3>
			<p>
				{{ $t('sideNav.cgu79') }}
				{{ $t('sideNav.cgu80') }}
			</p>

			<h3>{{ $t('sideNav.cgu81') }}</h3>
			<p>
				{{ $t('sideNav.cgu82') }}
			</p>

		</div>
	</div>
</template>

<style scoped>
button.open_snav {
	position: fixed;
	top: 0;
	left: 0;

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
	left: 0;
	
	width: 115px;
	height: 100%;

	background-color: #383838;

	z-index: 1000;

	overflow-y: auto;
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

nav a {
	display: flex;
	
	text-decoration: none;
	color: white;

	background-color: #202020;

	padding: 10px;

    border-radius: 6px;
}

nav a:hover {
	background-color: #4c4c4c;
	transition: 0.2s;
}

nav a p {
	padding: 0;
	margin: 0;
}

ul div {
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;

	margin-left: auto;
}

ul div.home {
	background-image: url("../../images/side_nav/home.png");

	height: 18px;
	width: 21px;
}

ul div.friends {
	background-image: url("../../images/side_nav/friends.png");

	height: 18px;
	width: 24px;
}

ul div.chats {
	background-image: url("../../images/side_nav/chats.png");

	height: 18px;
	width: 20px;
}

ul div.profile {
	background-image: url("../../images/side_nav/profile.png");

	height: 18px;
	width: 17px;
}

div.notif_friends {
	position: absolute;

	background-color: red;
	color: white;

	text-align: center;

	width: 20px;
	padding: 1px;
	padding-top: 2px;
	padding-bottom: 2px;

	top: 129px;
	left: 90px;

    border-radius: 50%;
}

div.notif_chats {
	position: absolute;

	background-color: red;
	color: white;

	text-align: center;

	width: 20px;
	padding: 1px;
	padding-top: 2px;
	padding-bottom: 2px;

	top: 188px;
	left: 90px;

    border-radius: 50%;
}

ul.bottom {
	position: absolute;

	bottom: 0;

    transition: transform 0.3s ease;
}

ul button {
	color: white;
	background-color: #202020;
	
	padding: 10px;
	
	text-decoration: none;
	text-align: left;

	border: none;
	cursor: pointer;

	border-radius: 6px;

	margin: 10px;

	z-index: 1000;
}

ul button:hover {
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
		transform: translateX(115px);
        transition: transform 0.3s ease;
	}

	nav {
		transform: translateX(-100%);
        transition: transform 0.3s ease;
	}

	nav.open {
		transform: translateX(0);
	}
}

@media screen and (max-height: 440px) {
	nav.open ul.bottom {
		/* transform: translateX(100%); */

		position: inherit;
		bottom: inherit;
	}
}
</style>
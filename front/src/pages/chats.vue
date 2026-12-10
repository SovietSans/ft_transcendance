<script setup>
import { SOCKET, API_URL } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/Username.vue'
import router from '@/router'

import { ref, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'

const friendList = ref([])
// friendList.value.push(["friend 1", 0])

const userId = ref(0)
const chatId = ref(0)
const select = ref(['', 0])
// const message_send = ref(0)

// first bool: if true == message venant de l'autre sinon de l'utilisateur
// second bool: if true == invitation a jouer
const messages = ref([])
// messages.value.push(["message venant de moi", false, false])
// messages.value.push(["message venant de l'ami", true, false])

const msg = ref('')
const autoScroll = ref(null)

const onMessage = (msg) => {
  if (msg.chatUserId !== userId.value)
  {
    const data = JSON.parse(msg.message)
    messages.value.push([data.data, true, data.isInvite]) // [msg, friend msg ?, invite ?]
  }
  console.log("message receive")
}

async function get_friends()
{
  const response = await fetch(`${API_URL}/friends/me`, 
  {
    method: 'GET',
    credentials: 'include',
  })
  const users_response = await fetch(`${API_URL}/users`,
  {
    method: 'GET',
    credentials: 'include',
  })
  
  if (!response.ok)
  {
    throw new Error(response.status)
  }
  if (!users_response.ok)
  {
    throw new Error(users_response.status)
  }
  const friends = await response.json()
  const users = await users_response.json()

  if (friends.length < 1)
  {
    return
  }
  for (let i = 0; i < users.length; i++)
  {
    for (let j = 0; j < friends.length; j++)
    {
      if (users[i].id === friends[j].friendId)
      {
        friendList.value.push([users[i].username, friends[j].friendId])
      }
    }
  }
  select.value = friendList.value[0]
}

async function get_chat_user_id()
{
  const response = await fetch(`${API_URL}/chat_users/me`,
  {
    method: 'POST',
    credentials: 'include',
    headers:
    {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(
    {
      'chatId': chatId.value
    })
  })
  if (!response.ok)
  {
    throw new Error(response.status)
  }
  const user = await response.json()
  
  userId.value = user.id
}

async function get_messages()
{
  const response = await fetch(`${API_URL}/messages/chat`,
  {
    method: 'POST',
    credentials: 'include',
    headers:
    {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(
    {
      'chatId': chatId.value
    })
  })
  if (!response.ok)
  {
    throw new Error(response.status)
  }
  const message_list = await response.json()

  for (let i = 0; message_list && i < message_list.length; i++)
  {
    const data = JSON.parse(message_list[i].message)
    if (message_list[i].chatUserId === userId.value)
    {
      messages.value.push([data.data, false, data.isInvite,])
    }
    else
    {
      messages.value.push([data.data, true, data.isInvite,])
    }
  }
}

async function get_chat()
{
  const response = await fetch(`${API_URL}/chats/me`,
  {
    method: 'POST',
    credentials: 'include',
    headers:
    {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(
    {
      'friendId': select.value[1]
    })
  })
  if (!response.ok)
  {
    throw new Error(response.status)
  }

  const chat = await response.json()

  chatId.value = chat.id
}

async function get_invite_status(invite)
{
  const data = JSON.parse(invite)
  const response = await fetch(`${API_URL}/invite/${data.id}`,
  {
    method: 'GET',
    credentials: 'include',
  })
  if (!response.ok)
  {
    throw new Error(response.status)
  }
  const invite_data = await response.json()

  return invite_data.status
}

async function sendMessage()
{
  messages.value.push([msg.value, false, false])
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
      'message': msg.value
    })
  })
  msg.value = '';
  if (!response.ok)
  {
    throw new Error(response.status)
  }

  await nextTick()

  if (autoScroll.value)
  {
    autoScroll.value.scrollTop = autoScroll.value.scrollHeight
  }
}

async function join(invite)
{
  const data = JSON.parse(invite)
  const response = await fetch(`${API_URL}/invite_request`,
  {
    method: 'POST',
    credentials: 'include',
    headers:
    {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(
    {
      'requestId': data.id,
      'status': 'accepted'
    })
  })

  if (!response.ok)
  {
    throw new Error(response.status)
  }
  const room_response = await fetch(`${API_URL}/rooms/${data.roomId}`,
  {
    method: 'GET',
    credentials: 'include'
  })

  if (!room_response.ok)
  {
    location.reload()
    console.log("no rooms found")
    return
  }

  const join_response = await fetch(`${API_URL}/rooms/${data.roomId}/join`, 
  {
    method: 'POST',
    credentials: 'include',
    headers:
    {
      'Content-Type': 'application/json'
    },
  })

  if (!join_response.ok)
  {
    throw new Error(response.status)
  }

  const status = await router.push({ name: 'black_jack_game', params: {id : data.roomId}})
  console.log(status)
}

async function decline(invite)
{
  const data = JSON.parse(invite)
  const response = await fetch(`${API_URL}/invite_request`,
  {
    method: 'POST',
    credentials: 'include',
    headers:
    {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(
    {
      'requestId': data.id,
      'status': 'declined'
    })
  })
  if (!response.ok)
  {
    throw new Error(response.status)
  }
  location.reload()
}

const onConnect = () => console.log('socket connected', SOCKET.id)
const onError = (e) => console.log('socket error:', e.message)
const onAnyLog = (event, ...args) => console.log('socket event:', event, args)

onMounted(() => {
  get_friends()
  
  if (!SOCKET.connected)
  {
    SOCKET.connect()
  }
  SOCKET.on('connect', onConnect)
  SOCKET.on('connect_error', onError)
  SOCKET.onAny(onAnyLog)
  SOCKET.on('message:new', onMessage)
})

onBeforeUnmount(() => {
  SOCKET.off('connect', onConnect)
  SOCKET.off('connect_error', onError)
  SOCKET.offAny(onAnyLog)
  SOCKET.off('message:new', onMessage)
})

watch(select, async () => {
  if (select.value && select.value[1] !== 0 && select.value[0] !== '')
  {
    messages.value = []
    await get_chat()
    await get_chat_user_id()
    await get_messages()
  }
})

</script>

<template>
  <Side_nav/>
  <Username/>

  <header>
    <h1>{{ $t('chats.title') }}</h1>
    <p>{{ $t('chats.subtitle') }}</p>
  </header>

  <main>
    <div class="friend_list">
      <div class="friend"
         v-for="friend in friendList"
         :key="friend"
         :class="{ selected: select === friend }"
         @click="select = friend">
          <div class="pp"></div>
          <p>{{ friend[0] }}</p>
          <div class="notif" v-if="friend[1] != 0">{{ friend[1] < 10 ? friend[1] : '9+' }}</div>
      </div>
    </div>

    <div class="chat">
      <router-link class="user" to="/user_profile">
        <div class="pp"></div>
        <p>{{ select[0] }}</p>
      </router-link>
      <div class="messages" ref="autoScroll">
        <div class="message"
           v-for="msg in messages"
           :key="msg"
           :class="{ your_msg: msg[1] != true }">
            <p v-if="!msg[2]">{{ msg[0] }}</p>
            <p v-if="msg[1] && msg[2]">{{ select[0] }} sent you an invitation to play</p>
            <p class="grayish" v-if="!msg[1] && msg[2]">{{ $t('chats.invitationSent') }}</p>
            <div class="buttons" v-if="msg[1] && msg[2]">
              <button @click="join(msg[0])" class="ok">{{ $t('common.join') }}</button>
              <button @click="decline(msg[0])" class="not_ok">{{ $t('common.refuse') }}</button>
            </div>
        </div>
      </div>
      <form @submit.prevent="sendMessage">
        <input type="text"
             v-model="msg"
             id="send-message"
             placeholder="$t('chats.messagePlaceholder')">
        <button type="submit" >{{ $t('chats.send') }}</button>
      </form>
    </div>
  </main>
</template>

<style scoped>
header {
  text-align: center;
  margin-left: 115px;
  margin-right: 10px;
  margin-bottom: 30px;
  color: white;
}

header h1 {
  margin: 0;
  font-size: 100px;
  padding-left: 20px;
  padding-right: 20px;
}

p {
  margin: 0;
}



main {
  margin-left: 155px;
  margin-top: 50px;
  margin-right: 40px;

  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 20px;

  height: 700px;
}

div.friend_list {
  padding: 10px;

  color: white;
  background-color: #383838;

  border-radius: 6px;

  display: flex;
  flex-direction: column;
  gap: 10px;

  grid-column: 1;

  overflow-y: auto;

  min-width: 100px;
}

div.friend {
  background-color: #202020;

  padding: 5px;

  border-radius: 6px;

  position: relative;

  display: flex;
  gap: 5px;

  cursor: pointer;
}

div.friend:hover {
  background-color: #4c4c4c;
  transition: 0.2s;
}

div.friend.selected {
  background-color: white;
  color: black;
}

div.pp {
  background-image: url("../images/profile_picture.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  width: 28px;
  height: 28px;

    border-radius: 50%;
}

div.friend p {
  margin: 5px 0;
}

div.notif {
  position: absolute;

  background-color: red;
  color: white;

  text-align: center;

  width: 20px;
  padding: 1px;
  padding-top: 2px;
  padding-bottom: 2px;

  top: -9px;
  right: -8px;

    border-radius: 50%;
}



div.chat {
  padding: 10px;

  color: white;
  background-color: #383838;

  border-radius: 6px;

  grid-column: 2;
}

a.user {
  display: flex;
  gap: 5px;

  margin-bottom: 10px;

  text-decoration: none;
  color: white;
}

a.user div.pp {
  background-image: url("../images/profile_picture.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  width: 32px;
  height: 32px;

    border-radius: 50%;
}

a.user p {
  font-size: 20px;
  padding-top: 4px;
}

div.messages {
  display: flex;
  flex-direction: column;
  gap: 10px;

  height: 580px;

  overflow-y: auto;

  border-radius: 6px;
}

div.messages::-webkit-scrollbar {
    width: 0;
}

div.message {
  background-color: #202020;
  color: white;
  
  max-width: 70%;

  overflow-wrap: anywhere;
  
  padding: 10px 10px 10px;
  
  border-radius: 6px;

  margin-right: auto;
}

div.your_msg {
  background-color: #646464;
  color: black;

  margin-right: inherit;
  margin-left: auto;
}

div.buttons {
  margin-top: 5px;

  display: flex;
  gap: 5px;
}

div.buttons button {
  padding: 5px;
  
  text-decoration: none;
  text-align: center;

  font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;
}

div.buttons button.ok {
  background-color: rgb(8, 170, 8);
}

div.buttons button.ok:hover {
  background-color: rgb(1, 120, 1);
  transition: 0.2s;
}

div.buttons button.not_ok {
  background-color: rgb(255, 0, 0);
  color: white;
}

div.buttons button.not_ok:hover {
  background-color: rgb(170, 1, 1);
  transition: 0.2s;
}

.grayish {
  color: rgb(42, 42, 42);
}

form {
  display: flex;
  gap: 10px;

  margin-top: 20px;
}

input {
  padding: 10px;

  border: 1px solid black;
  background-color: #a5a5a5;
  border-radius: 6px;

  font-size: 14px;

  width: 100%;
}

form button {
  padding: 10px;
  
  text-decoration: none;
  text-align: center;

  font-family: inherit;
    font-size: inherit;

    border: none;
    cursor: pointer;

    border-radius: 6px;

  background-color: #202020;
    color: white;
}



@media screen and (max-width: 800px) {
  main {
    margin-left: 0px;
    margin-right: 0px;
  }

  header {
    margin-left: 0px;
    margin-right: 0px;
    margin-top: 50px;
  }

  header h1 {
    font-size: 40px;
  }

  header p {
    font-size: 20px;
  }
}
</style>
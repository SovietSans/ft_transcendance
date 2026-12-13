<script setup>
import { SOCKET, API_URL, useSocketEvent } from '@/api'
import Side_nav from '@/pages/components/Side_nav.vue'
import Username from '@/pages/components/User.vue'
import router from '@/router'

import { getAvatarUrl } from '@/utils/avatar.js'

import { ref, nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const friendList = ref([])

const userId = ref(0)
const chatId = ref(0)
const select = ref(['', 0, ''])

const messages = ref([])
const msg = ref('')
const autoScroll = ref(null)

const errorMessage = ref('')
const inviteStatuses = ref({})

const onMessage = (newMessage) => {
    if (
        newMessage.chatId !== chatId.value ||
        newMessage.chatUserId === userId.value
    )
        return

    try
    {
        const data = JSON.parse(newMessage.message)

        messages.value.push([
            data.data,
            true,
            data.isInvite
        ])

        if (data.isInvite)
            get_invite_status(data.data)
    }
    catch (error)
    {
        console.error('Erreur réception message :', error)
    }
}

async function get_friends()
{
    try
    {
        const response = await fetch(`${API_URL}/friends/me`, {
            method: 'GET',
            credentials: 'include',
        })

        const users_response = await fetch(`${API_URL}/users`, {
            method: 'GET',
            credentials: 'include',
        })

        if (!response.ok)
            throw new Error(response.status)

        if (!users_response.ok)
            throw new Error(users_response.status)

        const friends = await response.json()
        const users = await users_response.json()

        friendList.value = []

        for (let i = 0; i < users.length; i++)
        {
            for (let j = 0; j < friends.length; j++)
            {
                if (Number(users[i].id) === Number(friends[j].friendId))
                {
                    friendList.value.push([
                        users[i].username,
                        friends[j].friendId,
                        getAvatarUrl(users[i].avatar)
                    ])
                }
            }
        }

        // Si on vient d'un profil, on sélectionne cet ami.
        const requestedFriendId = Number(route.query.friendId)

        const requestedFriend = friendList.value.find(
            friend => Number(friend[1]) === requestedFriendId
        )

        if (requestedFriend)
            select.value = requestedFriend
        else if (friendList.value.length > 0)
            select.value = friendList.value[0]
        else
            select.value = ['', 0, '']

        if (requestedFriendId && !requestedFriend)
        {
            errorMessage.value = "Cette personne n'est pas dans votre liste d'amis."
        }
    }
    catch (error)
    {
        console.error('Erreur récupération amis :', error)
        errorMessage.value = 'Impossible de récupérer la liste des amis.'
    }
}

async function get_chat_user_id()
{
    const response = await fetch(`${API_URL}/chat_users/me`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chatId: chatId.value
        })
    })

    if (!response.ok)
        throw new Error(response.status)

    const user = await response.json()

    userId.value = user.id
}

async function get_messages()
{
    const response = await fetch(`${API_URL}/messages/chat`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chatId: chatId.value
        })
    })

    if (!response.ok)
        throw new Error(response.status)

    const message_list = await response.json()

    messages.value = []
    inviteStatuses.value = {}

    for (let i = 0; i < message_list.length; i++)
    {
        try
        {
            const data = JSON.parse(message_list[i].message)

            const isMine = message_list[i].chatUserId === userId.value

            messages.value.push([
                data.data,
                !isMine,
                data.isInvite
            ])

            if (data.isInvite && !isMine)
                get_invite_status(data.data)
        }
        catch (error)
        {
            console.error('Erreur lecture message :', error)
        }
    }

    await nextTick()

    if (autoScroll.value)
        autoScroll.value.scrollTop = autoScroll.value.scrollHeight
}

async function get_chat()
{
    const response = await fetch(`${API_URL}/chats/me`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            friendId: select.value[1]
        })
    })

    if (!response.ok)
        throw new Error(response.status)

    const chat = await response.json()

    chatId.value = chat.id
}

async function get_invite_status(invite)
{
    try
    {
        const data = JSON.parse(invite)

        const response = await fetch(`${API_URL}/invite/${data.id}`, {
            method: 'GET',
            credentials: 'include',
        })

        if (!response.ok)
            throw new Error(response.status)

        const invite_data = await response.json()

        inviteStatuses.value = {
            ...inviteStatuses.value,
            [invite]: invite_data.status
        }
    }
    catch (error)
    {
        console.error('Erreur récupération invitation :', error)
    }
}

async function sendMessage()
{
    if (!msg.value.trim() || !chatId.value || !userId.value)
        return

    const messageText = msg.value.trim()

    errorMessage.value = ''

    try
    {
        const response = await fetch(`${API_URL}/messages`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chatUserId: userId.value,
                chatId: chatId.value,
                message: messageText
            })
        })

        const data = await response.json()

        if (!response.ok)
        {
            if (data.code === 'USER_BLOCKED')
                throw new Error('Impossible d’envoyer ce message : un blocage existe entre vous.')

            throw new Error(data.message || 'Impossible d’envoyer le message.')
        }

        messages.value.push([messageText, false, false])
        msg.value = ''

        await nextTick()

        if (autoScroll.value)
            autoScroll.value.scrollTop = autoScroll.value.scrollHeight
    }
    catch (error)
    {
        console.error('Erreur envoi message :', error)
        errorMessage.value = error.message
    }
}

async function join(invite)
{
    try
    {
        const data = JSON.parse(invite)

        const response = await fetch(`${API_URL}/invite_request`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                requestId: data.id,
                status: 'accepted'
            })
        })

        if (!response.ok)
            throw new Error(response.status)

        const room_response = await fetch(`${API_URL}/rooms/${data.roomId}`, {
            method: 'GET',
            credentials: 'include'
        })

        if (!room_response.ok)
        {
            console.log('Aucune salle trouvée')
            return
        }

        const join_response = await fetch(`${API_URL}/rooms/${data.roomId}/join`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
        })

        if (!join_response.ok)
            throw new Error(join_response.status)

        await router.push({
            name: 'black_jack_game',
            params: {
                id: data.roomId
            }
        })
    }
    catch (error)
    {
        console.error('Erreur rejoindre invitation :', error)
        errorMessage.value = 'Impossible de rejoindre cette partie.'
    }
}

async function decline(invite)
{
    try
    {
        const data = JSON.parse(invite)

        const response = await fetch(`${API_URL}/invite_request`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                requestId: data.id,
                status: 'declined'
            })
        })

        if (!response.ok)
            throw new Error(response.status)

        await get_messages()
    }
    catch (error)
    {
        console.error('Erreur refus invitation :', error)
        errorMessage.value = 'Impossible de refuser cette invitation.'
    }
}

async function selectChat()
{
    if (!select.value || !select.value[1])
        return

    messages.value = []
    chatId.value = 0
    userId.value = 0
    errorMessage.value = ''

    try
    {
        await get_chat()
        await get_chat_user_id()
        await get_messages()
    }
    catch (error)
    {
        console.error('Erreur récupération conversation :', error)
        errorMessage.value = 'Impossible de récupérer cette conversation.'
    }
}

onMounted(get_friends)

useSocketEvent('message:new', onMessage)

watch(select, selectChat)
</script>

<template>
    <Side_nav />
    <Username />

    <header>
        <h1>{{ $t('chats.title') }}</h1>
        <p>{{ $t('chats.subtitle') }}</p>
    </header>

    <main>
        <div class="friend_list">
            <div
                v-for="friend in friendList"
                :key="friend[1]"
                class="friend"
                :class="{ selected: select[1] === friend[1] }"
                @click="select = friend"
            >
                <div
                    class="pp"
                    :style="{ backgroundImage: `url(${friend[2]})` }"
                ></div>

                <p>{{ friend[0] }}</p>
            </div>
        </div>

        <div class="chat">
            <router-link
                v-if="select[1] !== 0"
                class="user"
                :to="`/users_profile/${select[1]}`"
            >
                <div
                    class="pp"
                    :style="{ backgroundImage: `url(${select[2]})` }"
                ></div>

                <p>{{ select[0] }}</p>
            </router-link>

            <p v-if="errorMessage" class="error">
                {{ errorMessage }}
            </p>

            <div class="messages" ref="autoScroll">
                <div
                    v-for="(message, index) in messages"
                    :key="index"
                    class="message"
                    :class="{ your_msg: !message[1] }"
                >
                    <p v-if="!message[2]">
                        {{ message[0] }}
                    </p>

                    <p class="grayish" v-if="!message[1] && message[2]">
                        {{ $t('chats.invitationSent') }}
                    </p>

                    <div v-if="message[1] && message[2]">
                        <div v-if="inviteStatuses[message[0]] === 'pending'">
                            <p>{{ select[0] }} sends you an invitation to play</p>

                            <div class="buttons">
                                <button
                                    @click="join(message[0])"
                                    class="ok"
                                >
                                    {{ $t('common.join') }}
                                </button>

                                <button
                                    @click="decline(message[0])"
                                    class="not_ok"
                                >
                                    {{ $t('common.refuse') }}
                                </button>
                            </div>
                        </div>

                        <p
                            class="darkgrayish"
                            v-else-if="inviteStatuses[message[0]]"
                        >
                            {{ select[0] }} sent you an invitation to play
                        </p>
                    </div>
                </div>
            </div>

            <form @submit.prevent="sendMessage">
                <input
                    type="text"
                    v-model="msg"
                    id="send-message"
                    :placeholder="$t('chats.messagePlaceholder')"
                >

                <button type="submit" :disabled="!chatId">
                    {{ $t('chats.send') }}
                </button>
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
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    width: 28px;
    height: 28px;

    flex-shrink: 0;
    border-radius: 50%;
}

div.friend p {
    margin: 5px 0;
}

div.chat {
    padding: 10px;

    color: white;
    background-color: #383838;

    border-radius: 6px;

    grid-column: 2;
    min-width: 0;
}

a.user {
    display: flex;
    gap: 5px;

    margin-bottom: 10px;

    text-decoration: none;
    color: white;
}

a.user div.pp {
    width: 32px;
    height: 32px;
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

    padding: 10px;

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

.darkgrayish {
    color: gray;
}

.error {
    color: #ff7777;
    margin-bottom: 10px;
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
    min-width: 0;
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

form button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media screen and (max-width: 800px) {
    main {
        margin-left: 0;
        margin-right: 0;
    }

    header {
        margin-left: 0;
        margin-right: 0;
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

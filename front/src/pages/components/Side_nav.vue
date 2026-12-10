<script setup>
import { ref } from 'vue'
 
const nb_notif_friends = ref(1)
const nb_notif_chats = ref(4)

const showSNav = ref(false)

function toggleSNav()
{
	showSNav.value = !showSNav.value
}

const showPrivPolicy = ref(false)
const showTermOService = ref(false)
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
			<h2>Privacy Policy — Only loosers loose</h2>
			<h3>Last updated: December 9, 2026</h3>
			<p>This Privacy Policy explains what personal data the casino website collects,
				why it is collected, how long it is retained, and what rights you have.
				It complies with the General Data Protection Regulation (GDPR, Regulation (EU) 2016/679)
				and the French Data Protection Act (Loi Informatique et Libertés).
				It supplements the Terms and Conditions of Use.
			</p>

			<h3>1. Data Controller</h3>
			<p>Only loosers loose is a student project developed as part of the 42 school's curriculum (ft_transcendence project).
				Data controller: Thomas PHILIPPE, Ugo BROUARD, Téodoric TREMEL, Mathis REGNIER LEROY
			</p>

			<h3>2. Data Collected</h3>
			<p><b>Account:</b> Username, email address, password <br>
				<b>API key:</b> Beginning of the key and hashed version of its secret part <br>
				<b>Game:</b> Virtual chip balance, bets, cards, results and winnings for each hand,
				tables created or joined, role at the table (host, guest, spectator), transaction history <br>
				<b>Social:</b> Friends, friend requests, game invitations, notifications, conversations and messages <br>
				<b>Technical:</b> Session cookie, IP address
				<br> <br>
				We do not collect: <br>
				- Your real name, postal address, or phone number; <br>
				- Banking details (the Website does not use real money); <br>
				- Your geographical location; <br>
				- Data for advertising purposes. <br>
			</p>

			<h3>3. Why We Use Your Data</h3>
			<p><b>Account, session cookie:</b> Creating and managing your account, logging you in. <br>
				<b>Game:</b> Operating the game: bets, dealing cards, paying out winnings. <br>
				<b>Social:</b> Operating friends, invitations, chats and notifications. <br>
				<b>API key:</b> Providing you with API access <br>
				<b>IP address, account and game data:</b> Protecting the Website and accounts:
				limiting login and registration attempts and abusive API requests, preventing cheating
				<br> <br>
				<b>Legal Basis:</b> Performance of the Terms and Conditions (Art. 6(1)(b) GDPR),
				Legitimate interest (Art. 6(1)(f) GDPR)
				<br> <br>
				Your data is never used for advertising, is never sold, and is not subject to profiling.
				Cards are drawn randomly by the server and never depend on your personal data.
			</p>

			<h3>4. Who Can Access Your Data</h3>
			<p><b>Other Users:</b> <br>
				- Any logged-in user can find your username through the friend search feature. <br>
				- Users at the same table can see your username, balance, bets, cards, and results. <br>
				- The names of tables you create are visible to all users. <br>
				- Your messages are visible to members of the conversation. <br>
				Your email address, password, and API key are never shown to other users.
				<br> <br>
				<b>The Team:</b> <br>
				Team members access data only when necessary to operate, secure, and fix the Website.
				<br> <br>
				<b>Third Parties:</b> <br>
				The Website does not use any external services: no advertising, audience measurement tools,
				fonts, or scripts loaded from another website. Your data is not shared with any third party,
				unless required by law (for example, following a request from a judicial authority).
			</p>

			<h3>5. Where Your Data Is Stored</h3>
			<p>
				Data is stored in a database hosted localy.
				The database is not directly accessible from the Internet.
				Real-time events (game actions, messages, notifications)
				are transmitted through an internal service and are not stored there.
				No data is transferred outside the European Union.
			</p>

			<h3>6. Data Retention Period</h3>
			<p><b>Account, game, friends, invitations, notifications:</b> As long as your account exists. <br>
				<b>Sent messages:</b> As long as the conversation exists. After your account is deleted, they are no longer linked to you. <br>
				<b>Session cookie:</b> 2 hours. <br>
				<b>IP address used to limit attempts:</b> From 1 minute to 1 hour, depending on the applicable limit.
				<br> <br>
				When you delete your account, your profile, wallet, game and transaction history, friends, invitations, notifications,
				and tables you host are deleted immediately.
			</p>

			<h3>7. Cookies</h3>
			<p>The Website uses only one cookie: <br>
				<b>- Adonis-session</b> Keeps you logged in for 2 hours
				Its contents are encrypted and cannot be read by page scripts.
				This cookie is strictly necessary for the Website to function
				and therefore does not require your consent.
				The Website does not use advertising, social media, or audience measurement cookies.
			</p>

			<h3>8. Security</h3>
			<p>To protect your data: <br>
				- All communications with the Website are encrypted (HTTPS); <br>
				- Passwords and API keys are hashed using the scrypt algorithm and are never stored in plaintext; <br>
				- The session cookie is protected (`HttpOnly` and `Secure` attributes); <br>
				- The number of attempts is limited: 5 login attempts per minute and 3 registrations per hour from the same IP address.
				For the API, the limit is 30 requests per minute per IP address and 60 per API key; <br>
				- Real-time connections use a token that is valid for only 60 seconds.
				<br> <br>
				In the event of a personal data breach that poses a risk to you,
				the team will notify the CNIL and the affected individuals, as required by the GDPR.
			</p>

			<h3>9. Your Rights</h3>
			<p>You have the following rights regarding your personal data: <br>
				- <b>Right of access</b>: to know what data we hold about you and obtain a copy; <br>
				- <b>Right to rectification</b>: to correct inaccurate data; <br>
				- <b>Right to erasure</b>: to have your data deleted; br	
				- <b>Right to restriction of processing</b>: to request that the use of your data be suspended; <br>
				- <b>Right to object</b>: to object to processing based on our legitimate interests; <br>
				- <b>Right to data portability</b>: to receive your data in a machine-readable format.
				<br> <br>
				You can exercise some of these rights directly through your profile: <br>
				- Change your username, email address, and password; <br> 
				- Delete your account.
				<br> <br>
				For other requests, please contact us at [contact email address].
				We will respond within one month and may ask you to verify your identity.
				If you believe your rights have not been respected,
				you can file a complaint with the CNIL (www.cnil.fr).
			</p>

			<h3>10. Changes to This Privacy Policy</h3>
			<p>
				This Privacy Policy may be modified at any time.
				The update date is displayed at the top of this document.
			</p>
		</div>
	</div>

	<div v-if="showTermOService" class="overlay">
		<div class="popup">
			<button class="close" @click="showTermOService = false">Close</button>
			<h2>Terms and Conditions of Use - Only Loosers Loose</h2>
			<p><b>Last updated: December 9, 2026</b></p>
	
			<h3>Article 1 — Purpose</h3>
			<p>These Terms and Conditions govern access to and use of the Ft_casino website.
				Ft_casino is an online multiplayer blackjack website that uses virtual currency only,
				with no real-world monetary value. <br>
				<b>Ft_casino is not a gambling website</b>: no real money can be wagered, won, or lost on the platform.
			</p>
	
			<h3>Article 2 — Publisher and Contact</h3>
			<p>Only Loosers Loose is a student project (ft_transcendence),
				and the development team is made of ttremel, maregnie, Ugbrouar, Thphilip
			</p>
	
			<h3>Article 3 — Acceptance of the Terms</h3>
			<p>By creating an account or using the Website, you agree to these Terms and Conditions without reservation.
				If you do not agree to them, you must not use the Website.
			</p>
	
			<h3>Article 4 — User Account</h3>
			<p><b>4.1 Account Creation</b> <br>
				To play, you must create an account using: <br>
				- A username between 1 and 15 characters; <br>
				- A valid email address; <br>
				- A password of at least 8 characters. <br>
				You agree to provide accurate information and to create only one account.
				<br> <br>
				<b>4.2 Security</b> <br>
				You are responsible for keeping your password confidential and for all activity carried out through your account.
				Passwords are stored in encrypted form and are never visible to the team.
				To protect accounts, the number of login attempts and account creation attempts is limited.
				<br> <br>
				<b>4.3 Account Modification</b> <br>
				You can change your username, email address, and password at any time through your profile.
				<br> <br>
				<b>4.4 Account Deletion</b> <br>
				You can delete your account at any time through your profile ("Delete Account").
				This deletion is permanent and results in the removal of: <br>
				- Your profile and wallet, including its entire balance; <br>
				- Your game and transaction history; <br>
				- Your friends, friend requests, invitations, and notifications; <br>
				- Any tables you are hosting. <br>
				Messages you have sent may remain visible in conversations,
				but they will no longer be linked to your account.
			</p>
	
			<h3>Article 5 — Virtual Currency</h3>
			<p>The Website uses a virtual currency called the chip (₳).
				Chips have no monetary value. They cannot be purchased,
				sold, or exchanged for real money, goods, or services,
				nor transferred to another user.
			</p>

			<h3>Article 6 — The Game</h3>
			<p><b>6.1 Rules</b> <br>
				Games follow the rules described in the "Blackjack Rules" document, accessible from within the game.
				Cards are drawn by the server using a random number generator based on an infinite number of decks.
				Consequently, the drawing probabilities differ from those of a real deck of cards, as explained in the rules.
				<br> <br>
				<b>6.2 Bets</b> <br>
				- A bet becomes final as soon as it has been deducted from your wallet at the end of the betting phase. <br>
				- A bet that has been placed will not be refunded if you leave the table or disconnect during a round. <br>
				- Winnings are automatically credited to your wallet at the end of the round.
				<br> <br>
				<b>6.3 Tables</b> <br>
				- Any user can create either a public table, open to everyone, or a private table, protected by a password. <br>
				- A table's name is visible to all users, regardless of its visibility settings. It must comply with the code of conduct set out in Article 9. <br>
				- The host of a table can start rounds and close the table.
			</p>

			<h3>Article 7 — Social Features</h3>
			<p>
				The Website allows you to search for other users, add or remove them as friends,
				chat with your friends, and invite them to join a table.
				You can decline a friend request or an invitation, and block a user.
			</p>

			<h3>Article 8 — Code of Conduct</h3>
			<p><b>By using the Website, you agree not to:</b> <br>
				- Choose a username, table name, or profile picture, or write a message that is insulting,
				hateful, discriminatory, violent, sexually explicit, or illegal; <br>
				- Harass, threaten, insult, or bother other users; <br>
				- Send unsolicited or advertising messages (spam); <br>
				- Impersonate another person or a member of the team; <br>
				- Exploit bugs, cheat, use multiple accounts, or automate gameplay to gain an advantage; <br>
				- Attempt to access accounts, data, or parts of the Website that you are not authorized to access,
				or disrupt its operation.
				<br> <br>
				The team may remove any content that does not comply with these rules.
			</p>

			<h3>Article 9 — Personal Data and Cookies</h3>
			<p><b>To operate the Website, we store:</b> <br>
				- Your username, email address, and password in hashed form; <br>
				- Your balance, bets, hands played, and transactions; <br>
				- Your friends, friend requests, invitations, notifications, and messages.
				<br> <br>
				This data is used solely for the operation of the Website. It is neither sold nor shared with third parties.
				The Website uses a session cookie, which is essential for keeping you logged in. It does not use any advertising or audience measurement cookies.
				You can view and modify your information through your profile, and delete your account at any time (Article 5.4).
				For further details, please refer to the Privacy Policy.
			</p>

			<h3>Article 10 — Intellectual Property</h3>
			<p>The Website and its content (code, text, graphics, images, and logos) belong to the publishing team or their respective authors.
				Any reproduction or reuse without authorization is prohibited.
			</p>

			<h3>Article 11 — Availability and Liability</h3>
			<p>As this is a student project, the Website is provided "as is", without any guarantee of availability or continuous operation.
				The team may suspend, modify, or reset the Website's data at any time, including accounts and balances.
				The team cannot be held liable for: <br>
				- Website interruptions or data loss; <br>
				- Loss of virtual chips, regardless of the cause; <br>
				- Content published by users. <br>
			</p>

			<h3>Article 12 — Responsible Gaming</h3>
			<p>Even without real money, gaming should remain a leisure activity.
				If you believe you may have a gambling problem,
				you can contact Joueurs Info Service at 09 74 75 13 13 (standard-rate call in France).
			</p>

			<h3>Article 13 — Applicable Law</h3>
			<p>These Terms and Conditions are governed by French law.</p>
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
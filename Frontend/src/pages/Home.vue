<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'

</script>

<template>
    <Side_nav/>

    <main>
        <header>
            <h1>Web site title</h1>
            <p>
                web site description if needed 
            </p>
        </header>

        <div class="main">
            <div class="container">
                <div class="Black_Jack">
                    <router-link to="/black_jack">
                        <h2>Black Jack</h2>
                        <p>
                            The black Jack is a card game where the objective is to have a better score than the croupier,
                            you have to be as close as possible to 21 without busting, at the start 2 cards are given to you and the croupier
                            if the score doesn't satisfy you, you can draw cards.
                        </p>
                    </router-link>
                </div>
            
                <div class="Roulette">
                    <router-link to="/roulette">
                        <h2>Roulette</h2>
                        <p>
                            The roulette is a game where a random number is chose between 0 an 36 using a ball and a Roulette,
                            and you have multiple bet options like the number it self, odd or even, 1-18 or 19-36, and so on,
                            the 0 is lonely and doesn't belongs in any groups.
                        </p>
                    </router-link>
                </div>

                <div class="Friends">
                    <router-link to="/friends">
                        <h2>Friends</h2>
                        <p>
                            search or make new friends, add theme to your friend list, chat with theme and play together in your private game
                        </p>
                    </router-link>
                </div>
	        </div>
        </div>
    </main>
</template>

<style scoped>
main {
    margin-left: 125px;
    margin-right: 10px;
}

div.main {
    margin-top: 50px;
}

header {
    text-align: center;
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



div.container {
	display: grid;
	grid-template-columns: 1fr 1fr;
	grid-template-rows: 1fr 1fr;
	gap: 20px;

	width: 100%;
	height: 685px;

}

div.Black_Jack {
	grid-column: 1 / 3;
	grid-row: 1;

	background-image:
		linear-gradient(to right, #202020, #20202066),
		url("../images/Black_Jack.jpg");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	padding: 10px;
	text-align: center;
}

div.Black_Jack:hover {
	background-image:
		linear-gradient(to right, #202020, #202020aa),
		url("../images/Black_Jack.jpg");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	transition: 0.5 all;
}

div.Black_Jack a {
	color: white;
	text-decoration: none;
}

div.Black_Jack h2 {
	font-size: 50px;
	transform: translateY(80px);
}

div.Black_Jack:hover h2 {
	transform: translateY(-1px);
	transition: 0.5s;
}

div.Black_Jack p {
    font-size: 20px;
	color: #FFFFFF00;
}

div.Black_Jack:hover p{
	color: #FFFFFFFF;
	transition: 0.5s;
}



div.Roulette {
	grid-column: 1;
	grid-row: 2;

	background-image:
		linear-gradient(to right, #202020, #20202066),
		url("../images/Roulette.jpeg");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	padding: 10px;
	text-align: center;
}

div.Roulette:hover {
	background-image:
		linear-gradient(to right, #202020, #202020aa),
		url("../images/Roulette.jpeg");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	transition: 0.5 all;
}

div.Roulette a {
	color: white;
	text-decoration: none;
}

div.Roulette h2 {
	font-size: 50px;
	transform: translateY(80px);
}

div.Roulette:hover h2 {
	transform: translateY(-1px);
	transition: 0.5s;
}

div.Roulette p {
	font-size: 20px;
	color: #FFFFFF00;
}

div.Roulette:hover p{
	color: #FFFFFFFF;
	transition: 0.5s;
}



div.Friends {
	grid-column: 2;
	grid-row: 2;

	background-color: #383838;
	text-align: center;

	padding: 10px;
}

div.Friends:hover {
	background-color: #4e4e4e;
	transition: 0.5 all;
}

div.Friends a {
	color: white;
	text-decoration: none;
}

div.Friends h2 {
	font-size: 50px;
	transform: translateY(80px);
}

div.Friends:hover h2 {
	transform: translateY(-1px);
	transition: 0.5s;
}

div.Friends p {
	font-size: 20px;
	color: #FFFFFF00;
}

div.Friends:hover p{
	color: #FFFFFFFF;
	transition: 0.5s;
}
</style>
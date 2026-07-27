<script setup>
</script>

<template>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gambling</title>
	<link rel="stylesheet" href="style.css">
</head>



<body>
    <nav class="side_nav">
        <li><a href="">Acceuil</a></li>
        <li><a href="">button 1</a></li>
        <li><a href="">button 2</a></li>
        <li><a href="">button 3</a></li>
        <li><a href="">button 4</a></li>
    </nav>

    <main class="content">
        <section class="Title">
            <h1>Gambling adict</h1>
            <p>
                if you are not a gambling adict, you should.<br>
                there are only advantage, you lose money, faith and mental health.
            </p>
        </section>
    
        <div class="first_games">
            <section class="Roulette">
                <a href="">
                    <h3>Roulette</h3>
                    <p>
                        The roulette is a game where a random number is chose between 0 an 36 using a ball and a Roulette,
                        and you have multiple bet options like the number it self, odd or even, 1-18 or 19-36, and so on,
                        the 0 is lonely and doesn't belongs in any groups.
                    </p>
                </a>
            </section>
        
            <section class="Black_Jack">
                <a href="">
                    <h3>Black Jack</h3>
                    <p>
                        The black Jack is a card game where the objective is to have a better score than the croupier,
                        you have to be as close as possible to 21 without busting, at the start 2 cards are given to you and the croupier
                        if the score doesn't satisfy you, you can draw cards.
                    </p>
                </a>
            </section>
        </div>
    
        <div class="second_games">
            <section class="Poker">
                <a href="">
                    <h3>Pocker</h3>
                    <p>
                        The Pocker is a card game where you play against other player,
                        you randomly get a hand and global card, and the objective is to have a better score that your opponent
                        or make him think so...
                    </p>
                </a>
            </section>

            <section class="Slot_Machin">
                <a href="">
                    <h3>Slot Machin</h3>
                    <p>
                        Roll the slot, get a match and win
                    </p>
                </a>
            </section>
        </div>
    
    </main>

</body>
</html>
</template>

<style scoped>
body {
    background-color: gray;
}



nav.side_nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 115px;
    height: 100%;
    background-color: #383838;
    color: white;
    list-style: none;
}

nav.side_nav a {
    color: white;
    text-decoration: none;
    background-color: #202020;
    padding: 10px;
    padding-top: 20px;
    padding-bottom: 20px;
}

nav.side_nav li {
    margin-top: 60px;
    margin-left: 20px;
}



main.content {
    margin-left: 115px;
    margin-right: 10px;
}



section.Title {
    background-color: green;
    margin: 20px;
}

section.Title h1 {
    font-size: 100px;
    color: white;
    margin-top: 20px;
    padding-left: 20px;
}

section.Title p {
    padding: 10px;
}



div.first_games {
    display: flex;
    padding-left: 20px;
    padding-right: 20px;
    gap: 20px;
}



section.Roulette {
    background-image:
        linear-gradient(to right, #202020, #20202066),
        url("images/Roulette.jpeg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 60%;
    height: 250px;
    padding: 10px;
    text-align: center;
}

section.Roulette:hover {
    background-image:
        linear-gradient(to right, #202020, #202020aa),
        url("images/Roulette.jpeg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transition: 0.5 all;
}

section.Roulette a {
    color: white;
    text-decoration: none;
}

section.Roulette h3 {
    font-size: 30px;
    transform: translateY(75px);
}

section.Roulette:hover h3 {
    transform: translateY(-1px);
    transition: 0.5s;
}

section.Roulette p {
    color: #FFFFFF00;
}

section.Roulette:hover p{
    color: #FFFFFFFF;
    transition: 0.5s;
}



section.Black_Jack {
    background-image:
        linear-gradient(to right, #202020, #20202066),
        url("images/Black_Jack.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 60%;
    height: 250px;
    padding: 10px;
    text-align: center;
}

section.Black_Jack:hover {
    background-image:
        linear-gradient(to right, #202020, #202020aa),
        url("images/Black_Jack.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transition: 0.5 all;
}

section.Black_Jack a {
    color: white;
    text-decoration: none;
}

section.Black_Jack h3 {
    font-size: 30px;
    transform: translateY(75px);
}

section.Black_Jack:hover h3 {
    transform: translateY(-1px);
    transition: 0.5s;
}

section.Black_Jack p {
    color: #FFFFFF00;
}

section.Black_Jack:hover p{
    color: #FFFFFFFF;
    transition: 0.5s;
}



div.second_games {
    display: flex;
    padding: 20px;
    gap: 20px;
}



section.Poker {
    background-image:
        linear-gradient(to right, #202020, #20202066),
        url("images/Poker.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 60%;
    height: 250px;
    padding: 10px;
    text-align: center;
}

section.Poker:hover {
    background-image:
        linear-gradient(to right, #202020, #202020aa),
        url("images/Poker.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transition: 0.5 all;
}

section.Poker a {
    color: white;
    text-decoration: none;
}

section.Poker h3 {
    font-size: 30px;
    transform: translateY(75px);
}

section.Poker:hover h3 {
    transform: translateY(-1px);
    transition: 0.5s;
}

section.Poker p {
    color: #FFFFFF00;
}

section.Poker:hover p{
    color: #FFFFFFFF;
    transition: 0.5s;
}



section.Slot_Machin {
    background-image:
        linear-gradient(to right, #202020, #20202066),
        url("images/Slot_Machin.webp");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 60%;
    height: 250px;
    padding: 10px;
    text-align: center;
}

section.Slot_Machin:hover {
    background-image:
        linear-gradient(to right, #202020, #202020aa),
        url("images/Slot_Machin.webp");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transition: 0.5 all;
}

section.Slot_Machin a {
    color: white;
    text-decoration: none;
}

section.Slot_Machin h3 {
    font-size: 30px;
    transform: translateY(75px);
}

section.Slot_Machin:hover h3 {
    transform: translateY(-1px);
    transition: 0.5s;
}

section.Slot_Machin p {
    color: #FFFFFF00;
}

section.Slot_Machin:hover p{
    color: #FFFFFFFF;
    transition: 0.5s;
}

</style>

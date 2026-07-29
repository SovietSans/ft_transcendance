<script setup>
</script>

<template>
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

	<section class="Slot_Machine">
		<a href="">
			<h3>Slot Machine</h3>
			<p>
				Roll the slot, get a match and win
			</p>
		</a>
	</section>
</template>

<style scoped>
	section.Poker {
		background-image:
			linear-gradient(to right, #202020, #20202066),
			url("../images/Poker.jpg");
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
			url("../images/Poker.jpg");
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



	section.Slot_Machine {
		background-image:
			linear-gradient(to right, #202020, #20202066),
			url("../images/Slot_Machine.webp");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		width: 60%;
		height: 250px;
		padding: 10px;
		text-align: center;
	}

	section.Slot_Machine:hover {
		background-image:
			linear-gradient(to right, #202020, #202020aa),
			url("../images/Slot_Machine.webp");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		transition: 0.5 all;
	}

	section.Slot_Machine a {
		color: white;
		text-decoration: none;
	}

	section.Slot_Machine h3 {
		font-size: 30px;
		transform: translateY(75px);
	}

	section.Slot_Machine:hover h3 {
		transform: translateY(-1px);
		transition: 0.5s;
	}

	section.Slot_Machine p {
		color: #FFFFFF00;
	}

	section.Slot_Machine:hover p{
		color: #FFFFFFFF;
		transition: 0.5s;
	}
</style>
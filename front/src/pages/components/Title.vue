<script setup>
</script>

<template>
	<header>
		<h1>Only loosers loose</h1>
		<p>
			wellcome to our Blackjack websit,<br>
			where you can try to beat our honest croupier<br>
			where ever you want, when ever you want, with who ever you want,<br>
			with bet going from one to more than a thousand coins.<br>
		</p>
	</header>
</template>

<style scoped>
header {
	text-align: center;
	color: white;

	margin-left: 115px;
	margin-right: 10px;
	margin-bottom: 30px;

	display: flex;
	flex-direction: column;
	justify-content: center;
}

header h1 {
    font-size: 100px;

    margin: 0;
    padding-left: 20px;
    padding-right: 20px;
}

header p {
	font-size: 30px;

    margin: 0;
}

@media screen and (max-width: 800px) {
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



<style setup>
</style>

<template>
	<header>
		<h1>Black Jack</h1>
		<p>the goal is to beat the dealer, by getting as close as possible to 21 without busting.</p>
	</header>
</template>

<style scoped>
header {
	text-align: center;
	margin-left: 115px;
	margin-right: 115px;
	margin-bottom: 30px;
	color: white;
}

header h1 {
	margin: 0;
	font-size: 100px;
	padding-left: 20px;
	padding-right: 20px;
}

header p {
	margin: 0;
}

@media screen and (max-width: 800px) {
	header {
		margin-left: 10px;
		margin-top: 30px;
		margin-right: 10px;
	}
}
</style>
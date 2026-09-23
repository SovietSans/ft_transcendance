<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
</script>

<template>
	<Side_nav/>

	<header>
		<h1>Profile</h1>
		<p>manage your profile</p>
	</header>

	<main>
		<!-- changement de parametre du compte username, mail, password -->
		 <h2>Username here</h2>
		 <h3>WAAAAAAALETTE</h3>
		 <button>change username</button>
		 <button>change mail</button>
		 <button>change password</button>

		 <h2>Historique des matche</h2>
		 <h2>Mettre tout le caca d'inventaire ici</h2>

		 <button>Log out</button>
		 <button>Delete account</button>
		<!-- bouton deconection/suppression -->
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
	margin: 20px 0 0 0;
	font-size: 100px;
	padding-left: 20px;
	padding-right: 20px;
}

header p {
	margin: 0;
}



main {
	margin-left: 115px;
	margin-right: 10px;
	background-color: #383838;
}
</style>